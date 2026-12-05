import { BASE } from "@/lib/site";
export const revalidate = 86400;
export function GET() {
  const col = (name: string, summary: string) => [`/api/v1/${name}`, { get: { summary, operationId: `list_${name}`, responses: { "200": { description: "OK", content: { "application/json": { schema: { type: "object", properties: { collection: { type: "string" }, count: { type: "integer" }, items: { type: "array", items: { type: "object" } } } } } } } } } }];
  const spec = {
    openapi: "3.1.0",
    info: { title: "ASTOH public content API", version: "1.0.0", description: "Read-only JSON access to ASTOH products, projects, news and info pages (EN + AR fields, *Ar suffix). Also see /llms.txt." },
    servers: [{ url: BASE }],
    paths: Object.fromEntries([
      col("products", "Stone surface products"), col("projects", "Reference projects"), col("news", "News articles"),
      col("pages", "Information pages (FAQ, locations, certifications...)"), col("brands", "Brands"), col("collections", "Collections"),
      col("slides", "Home slides"), col("stats", "Company statistics"), col("tabs", "Technology tabs"),
      ["/api/v1/site", { get: { summary: "Company contact and settings", operationId: "get_site", responses: { "200": { description: "OK" } } } }],
    ]),
  };
  return Response.json(spec, { headers: { "access-control-allow-origin": "*", "cache-control": "public, s-maxage=86400" } });
}
