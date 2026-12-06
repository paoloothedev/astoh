"use client";

import { useCallback, useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
import type { Ctx } from "./views";

type U = { user_id: string; username: string; created_at: string };

export default function UsersPanel({ ctx }: { ctx: Ctx }) {
  const { op, toast, lang } = ctx;
  const ar = lang === "ar";
  const sb = supabaseBrowser();
  const [users, setUsers] = useState<U[]>([]);
  const [me, setMe] = useState("");
  const [nu, setNu] = useState({ username: "", password: "" });
  const [pw, setPw] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    const { data } = await sb.rpc("admin_list_users");
    setUsers((data as U[]) ?? []);
    const s = await sb.auth.getUser();
    setMe(s.data.user?.id ?? "");
  }, [sb]);
  useEffect(() => { load(); }, [load]);

  const rpc = (fn: string, args: Record<string, unknown>) => async () => {
    const { error } = await sb.rpc(fn, args);
    if (error) throw new Error(error.message);
    await load();
  };
  const ok = ar ? "تم الحفظ" : "Saved";

  return (
    <div className="adm-panel">
      <h3>{ar ? "المستخدمون وكلمات المرور" : "Users & passwords"}</h3>
      <p className="adm-sub" style={{ margin: "0 0 14px" }}>{ar ? "أضف مستخدمًا جديدًا للوحة التحكم أو غيّر كلمة مرور مستخدم (8 أحرف على الأقل)." : "Add a new dashboard user or change a user's password (min 8 characters)."}</p>
      {users.map((u) => (
        <div className="f3" key={u.user_id} style={{ alignItems: "end", marginBottom: 12 }}>
          <div className="fld"><label>{ar ? "اسم المستخدم" : "Username"}{u.user_id === me ? (ar ? " (أنت)" : " (you)") : ""}</label><input className="inp" readOnly value={u.username} style={{ direction: "ltr", textAlign: "start" }} /></div>
          <div className="fld"><label>{ar ? "كلمة مرور جديدة" : "New password"}</label><input className="inp" type="password" autoComplete="new-password" value={pw[u.user_id] || ""} onChange={(e) => setPw((p) => ({ ...p, [u.user_id]: e.target.value }))} /></div>
          <div className="row">
            <button className="btn btn-g" onClick={() => { if ((pw[u.user_id] || "").length < 8) return toast(ar ? "8 أحرف على الأقل" : "Min 8 characters", true); op(rpc("admin_set_password", { p_user: u.user_id, p_password: pw[u.user_id] }), ok).then(() => setPw((p) => ({ ...p, [u.user_id]: "" }))); }}><span>{ar ? "تغيير كلمة المرور" : "Change password"}</span></button>
            {u.user_id !== me && <button className="btn btn-g" onClick={() => { if (confirm(ar ? "حذف هذا المستخدم؟" : "Delete this user?")) op(rpc("admin_delete_user", { p_user: u.user_id }), ok); }}><span>{ar ? "حذف" : "Delete"}</span></button>}
          </div>
        </div>
      ))}
      <h3 style={{ marginTop: 24 }}>{ar ? "إضافة مستخدم" : "Add user"}</h3>
      <div className="f3" style={{ alignItems: "end" }}>
        <div className="fld"><label>{ar ? "اسم المستخدم" : "Username"}</label><input className="inp" autoComplete="off" value={nu.username} onChange={(e) => setNu({ ...nu, username: e.target.value })} style={{ direction: "ltr", textAlign: "start" }} /></div>
        <div className="fld"><label>{ar ? "كلمة المرور" : "Password"}</label><input className="inp" type="password" autoComplete="new-password" value={nu.password} onChange={(e) => setNu({ ...nu, password: e.target.value })} /></div>
        <div className="row"><button className="btn btn-p" onClick={() => op(rpc("admin_create_user", { p_username: nu.username, p_password: nu.password }), ok).then((k) => k && setNu({ username: "", password: "" }))}><span>{ar ? "إضافة" : "Add user"}</span></button></div>
      </div>
    </div>
  );
}
