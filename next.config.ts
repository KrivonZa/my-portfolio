import type { NextConfig } from "next";

// RFC 8288 Link headers that point agents to machine-readable versions of each page.
const linkHeader = (markdownPath: string) =>
  [
    `<${markdownPath}>; rel="alternate"; type="text/markdown"`,
    `</llms.txt>; rel="describedby"; type="text/plain"`,
    `</sitemap.xml>; rel="describedby"; type="application/xml"`,
  ].join(", ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/", headers: [{ key: "Link", value: linkHeader("/index.md") }] },
      { source: "/resume", headers: [{ key: "Link", value: linkHeader("/resume.md") }] },
    ];
  },
};

export default nextConfig;
