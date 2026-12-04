import type { NextRequest } from "next/server";
import { buildMarkdownResponse, buildNotFoundMarkdown } from "@/lib/llms";

export function GET(request: NextRequest) {
  const path = request.headers.get("x-original-path") ?? request.nextUrl.pathname;
  return buildMarkdownResponse(buildNotFoundMarkdown(path), 404);
}
