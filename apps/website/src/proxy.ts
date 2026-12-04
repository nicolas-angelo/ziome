import { clerkMiddleware } from "@clerk/nextjs/server";

import type { NextFetchEvent, NextRequest } from "next/server";

const auth = clerkMiddleware();

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  const { pathname, search } = request.nextUrl;
  if (process.env.NODE_ENV === "development" && pathname.startsWith("/@fs/")) {
    // Astro chooses its JS/CSS transformer using bare query flags. Next's
    // external rewrites serialize those flags with "=" and return raw source.
    const origin = new URL(process.env.DOCS_ORIGIN || "http://127.0.0.1:3001");
    const moduleUrl = new URL(pathname + search.replace(/=(?=&|$)/g, ""), origin);
    return fetch(moduleUrl, { headers: { accept: request.headers.get("accept") ?? "*/*" } });
  }
  return auth(request, event);
}

export const config = {
  matcher: [
    "/((?!(?:docs|blog|api/docs)(?:/|$)|_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|avif|png|gif|svg|ico|ttf|woff2?|webmanifest)).*)",
    "/__clerk/(.*)",
    "/@fs/:module*",
  ],
};
