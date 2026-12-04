import { buildLlmsTxt, buildMarkdownResponse } from "@/lib/llms";

export function GET() {
  return buildMarkdownResponse(buildLlmsTxt());
}
