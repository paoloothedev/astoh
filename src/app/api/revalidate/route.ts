import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";

/** Called by the dashboard after a save. Only a signed-in admin (verified through Supabase RLS) can trigger it. */
export async function POST(req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return NextResponse.json({ ok: false }, { status: 401 });

  const sb = supabaseServer(token);
  const { data: u, error } = await sb.auth.getUser(token);
  if (error || !u.user) return NextResponse.json({ ok: false }, { status: 401 });
  const { data: admin } = await sb.from("admins").select("user_id").eq("user_id", u.user.id).maybeSingle();
  if (!admin) return NextResponse.json({ ok: false }, { status: 403 });

  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
