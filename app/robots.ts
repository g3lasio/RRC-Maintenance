import type { MetadataRoute } from "next";
import { absoluteUrl, SITE_URL } from "./lib/seo";

// Assistants and answer engines that should be able to read and cite RRC. They
// are listed explicitly rather than relying on the wildcard rule because several
// of these crawlers only honour a group that names their own user agent, and a
// few (Google-Extended, Applebot-Extended) exist solely as an opt-in signal and
// have no effect unless they appear by name.
const AI_CRAWLERS = [
  // OpenAI / ChatGPT
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  // Anthropic / Claude
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  // Google and Apple assistant surfaces
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  // Other answer engines and agent platforms
  "PerplexityBot",
  "Perplexity-User",
  "MistralAI-User",
  "Meta-ExternalAgent",
  "Amazonbot",
  "DuckAssistBot",
  "cohere-ai",
  "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: ["Googlebot", "Bingbot", ...AI_CRAWLERS],
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
