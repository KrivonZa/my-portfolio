// robots.txt is a route handler (not app/robots.ts) because MetadataRoute.Robots
// cannot emit Content-Signal directives (https://contentsignals.org/).
import { SITE_URL } from "@/lib/resume-data";

export const dynamic = "force-static";

const CONTENT_SIGNAL = "Content-Signal: search=yes, ai-input=yes, ai-train=yes";

const AGENTS = ["*", "GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"];

export function GET() {
  const groups = AGENTS.map(
    (agent) => `User-Agent: ${agent}\n${CONTENT_SIGNAL}\nAllow: /`,
  ).join("\n\n");

  return new Response(`${groups}\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
