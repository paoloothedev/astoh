import type { MetadataRoute } from "next";
import { BASE } from "@/lib/site";

const AI = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot", "Bytespider", "Amazonbot", "cohere-ai", "MistralAI-User", "Meta-ExternalAgent"];
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin"] },
      { userAgent: AI, allow: ["/", "/api/v1/", "/api/openapi.json", "/llms.txt", "/llms-full.txt"], disallow: ["/admin"] },
    ],
    sitemap: `${BASE}/sitemap.xml`,
  };
}
