import { NextResponse, type NextRequest } from "next/server";

// Markdown for Agents: serve a Markdown version of a page when the client asks
// for text/markdown in Accept. Browsers never send it, so they keep getting HTML.
const MARKDOWN_ROUTES: Record<string, string> = {
  "/": "/index.md",
  "/resume": "/resume.md",
};

function wantsMarkdown(accept: string | null) {
  return !!accept && /(^|,)\s*text\/markdown\b/i.test(accept);
}

export function proxy(request: NextRequest) {
  const target = MARKDOWN_ROUTES[request.nextUrl.pathname];

  const response =
    target && wantsMarkdown(request.headers.get("accept"))
      ? NextResponse.rewrite(new URL(target, request.url))
      : NextResponse.next();

  // The same URL serves HTML or Markdown depending on Accept, so caches must key on it.
  response.headers.set("Vary", "Accept");
  return response;
}

export const config = {
  matcher: ["/", "/resume"],
};
