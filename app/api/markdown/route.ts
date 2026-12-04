import { buildHomeMarkdown, buildMarkdownResponse } from "@/lib/llms";

export function GET() {
  return buildMarkdownResponse(buildHomeMarkdown());
}
