import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getArticle, getCaseStudy, getService } from "@/lib/content";

const KNOWN_PAGE_ROUTES = new Set([
  "/",
  "/projects",
  "/resume",
  "/about",
  "/privacy",
  "/case-studies",
  "/services",
  "/articles",
  "/tools",
  "/ask-my-portfolio",
  "/job-matcher",
  "/engineering-graph",
  "/engineering-playground",
  "/docs",
  "/nord",
]);

const MARKDOWN_LINK_HEADER =
  '</llms.txt>; rel="alternate"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown", </resume.md>; rel="alternate"; type="text/markdown", </openapi.json>; rel="service-desc"; type="application/openapi+json", </.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json", </docs>; rel="service-doc"';

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  return acceptHeader.toLowerCase().includes("text/markdown");
}

function prefersJson(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  return acceptHeader.toLowerCase().includes("application/json");
}

function isKnownRoute(pathname: string): boolean {
  if (KNOWN_PAGE_ROUTES.has(pathname)) return true;
  if (pathname.startsWith("/nord/")) return true;
  if (pathname.startsWith("/case-studies/")) {
    return Boolean(getCaseStudy(pathname.slice("/case-studies/".length)));
  }
  if (pathname.startsWith("/services/")) {
    return Boolean(getService(pathname.slice("/services/".length)));
  }
  if (pathname.startsWith("/articles/")) {
    return Boolean(getArticle(pathname.slice("/articles/".length)));
  }
  return false;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accept = request.headers.get("accept");

  if (prefersMarkdown(accept)) {
    if (pathname === "/resume") {
      return NextResponse.rewrite(new URL("/resume.md", request.url));
    }
    if (pathname === "/projects") {
      return NextResponse.rewrite(new URL("/llms-full.txt", request.url));
    }
    if (isKnownRoute(pathname)) {
      return NextResponse.rewrite(new URL("/api/markdown", request.url));
    }
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-original-path", pathname);
    return NextResponse.rewrite(
      new URL("/api/markdown-not-found", request.url),
      { request: { headers: requestHeaders } }
    );
  }

  if (prefersJson(accept) && !isKnownRoute(pathname)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-original-path", pathname);
    return NextResponse.rewrite(
      new URL("/api/json-not-found", request.url),
      { request: { headers: requestHeaders } }
    );
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  response.headers.append("Link", MARKDOWN_LINK_HEADER);
  return response;
}

export const config = {
  matcher: [
    "/((?!api|\\.well-known|_next/static|_next/image|favicon.ico|sitemap\\.xml|robots\\.txt|llms\\.txt|llms-full\\.txt|resume\\.md|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|pdf|woff2?|css|js|json|txt|xml)).*)",
  ],
};
