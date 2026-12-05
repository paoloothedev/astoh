"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import seed from "@/lib/seed.json";
import { supabaseBrowser } from "@/lib/supabase";
import { buildContent, type Content } from "@/lib/types";

type Row = { collection: string; id: string; data: Record<string, unknown> };

/** Live content for the dashboard: Supabase table + realtime + write helpers (RLS: admins only). */
export function useAdminData(enabled: boolean) {
  const sb = supabaseBrowser();
  const [rows, setRows] = useState<Row[]>([]);
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await sb.from("content_docs").select("collection,id,data");
    if (!error && data) setRows(data as Row[]);
    setReady(true);
  }, [sb]);

  /** tell the public site (ISR) to refresh */
  const revalidate = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      const { data } = await sb.auth.getSession();
      const token = data.session?.access_token;
      if (token) fetch("/api/revalidate", { method: "POST", headers: { Authorization: `Bearer ${token}` } }).catch(() => {});
    }, 800);
  }, [sb]);

  useEffect(() => {
    if (!enabled) return;
    load();
    const ch = sb.channel("admin_content_live").on("postgres_changes", { event: "*", schema: "public", table: "content_docs" }, () => load()).subscribe();
    return () => { sb.removeChannel(ch); };
  }, [enabled, load, sb]);

  const content: Content = useMemo(() => buildContent(rows), [rows]);

  const upsertLocal = (r: Row) => setRows((cur) => [...cur.filter((x) => !(x.collection === r.collection && x.id === r.id)), r]);

  const write = useCallback(async (collection: string, id: string, data: Record<string, unknown>) => {
    const clean = JSON.parse(JSON.stringify(data));
    delete clean.id;
    const prev = rows.find((x) => x.collection === collection && x.id === id);
    if (prev?.data?._demo && clean._demo === undefined) clean._demo = true; // editing a demo item keeps it demo
    const { error } = await sb.from("content_docs").upsert({ collection, id, data: clean }, { onConflict: "collection,id" });
    if (error) throw error;
    upsertLocal({ collection, id, data: clean });
    revalidate();
  }, [sb, revalidate, rows]);

  const remove = useCallback(async (collection: string, id: string) => {
    const { error } = await sb.from("content_docs").delete().eq("collection", collection).eq("id", id);
    if (error) throw error;
    setRows((cur) => cur.filter((x) => !(x.collection === collection && x.id === id)));
    revalidate();
  }, [sb, revalidate]);

  const upsertMany = useCallback(async (list: Row[]) => {
    const { error } = await sb.from("content_docs").upsert(list, { onConflict: "collection,id" });
    if (error) throw error;
    await load();
    revalidate();
  }, [sb, load, revalidate]);

  const exportJson = () => {
    const out: Record<string, Record<string, unknown>> = {};
    rows.forEach((r) => { (out[r.collection] = out[r.collection] || {})[r.id] = r.data; });
    return JSON.stringify(out, null, 1);
  };
  const importJson = async (text: string) => {
    const n = JSON.parse(text) as Record<string, Record<string, Record<string, unknown>>>;
    if (!n.products) throw new Error("bad file");
    await upsertMany(Object.entries(n).flatMap(([collection, docs]) => Object.entries(docs).map(([id, data]) => ({ collection, id, data }))));
  };
  const resetToSeed = async () => {
    const n = seed as unknown as Record<string, Record<string, Record<string, unknown>>>;
    await upsertMany(Object.entries(n).flatMap(([collection, docs]) => Object.entries(docs).map(([id, data]) => ({ collection, id, data: collection === "cfg" ? data : { ...data, _demo: true } }))));
  };
  const deleteDemo = async () => {
    const { error } = await sb.from("content_docs").delete().neq("collection", "cfg").filter("data->>_demo", "eq", "true");
    if (error) throw error;
    await load();
    revalidate();
  };

  const upload = useCallback(async (file: File): Promise<string> => {
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "jpg";
    const path = `uploads/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await sb.storage.from("media").upload(path, file, { contentType: file.type, cacheControl: "31536000" });
    if (error) throw error;
    return sb.storage.from("media").getPublicUrl(path).data.publicUrl;
  }, [sb]);

  return { content, ready, write, remove, exportJson, importJson, resetToSeed, deleteDemo, upload };
}
export type AdminData = ReturnType<typeof useAdminData>;
