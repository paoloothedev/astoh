import { supabaseServer } from "./supabase";
import { buildContent, emptyContent, type Content } from "./types";

/** Server-side read of all site content from Supabase (public RLS read). */
export async function getContent(): Promise<Content> {
  try {
    const { data, error } = await supabaseServer().from("content_docs").select("collection,id,data");
    if (error || !data) return emptyContent();
    return buildContent(data, true);
  } catch {
    return emptyContent();
  }
}
