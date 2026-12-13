import type { NextRequest } from "next/server";
import { buildApiErrorResponse } from "@/lib/api-error";

export function GET(request: NextRequest) {
  const path = request.headers.get("x-original-path") ?? request.nextUrl.pathname;
  return buildApiErrorResponse({
    status: 404,
    code: "ROUTE_NOT_FOUND",
    message: `No resource exists at "${path}".`,
    hint: "Check /sitemap.xml, /llms.txt, or /openapi.json for valid pages and API endpoints.",
    path,
    headers: {
      Vary: "Accept",
    },
  });
}
