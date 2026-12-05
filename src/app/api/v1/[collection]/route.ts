import { getContent } from "@/lib/content";
import { COLLS } from "@/lib/types";

export const revalidate = 3600;
const CORS = { "access-control-allow-origin": "*", "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400" };

/** Public read-only JSON API (demo items hidden once real data exists). */
export async function GET(_: Request, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const c = await getContent();
  if (collection === "site") return Response.json({ site: c.site }, { headers: CORS });
  if (!(COLLS as readonly string[]).includes(collection)) return Response.json({ error: "unknown collection", collections: [...COLLS, "site"] }, { status: 404, headers: CORS });
  const items = (c[collection as (typeof COLLS)[number]] as Record<string, unknown>[]).map(({ _demo, ...r }) => (void _demo, r));
  return Response.json({ collection, count: items.length, items }, { headers: CORS });
}
export const OPTIONS = () => new Response(null, { status: 204, headers: { ...CORS, "access-control-allow-methods": "GET" } });
