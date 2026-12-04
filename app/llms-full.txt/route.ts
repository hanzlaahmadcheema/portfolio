import { buildLlmsFullTxt, buildMarkdownResponse } from "@/lib/llms";

export function GET() {
  return buildMarkdownResponse(buildLlmsFullTxt());
}
