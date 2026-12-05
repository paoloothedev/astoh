import { getContent } from "@/lib/content";
import { toMarkdown } from "@/lib/site";
export const revalidate = 3600;
export async function GET() {
  return new Response(toMarkdown(await getContent(), false), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, s-maxage=3600" } });
}
