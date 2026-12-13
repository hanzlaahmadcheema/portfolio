import type { NextRequest } from "next/server";
import { buildApiErrorResponse } from "@/lib/api-error";

function handleNotFound(request: NextRequest) {
  const path = request.nextUrl.pathname;
  return buildApiErrorResponse({
    status: 404,
    code: "ENDPOINT_NOT_FOUND",
    message: `API endpoint "${path}" does not exist.`,
    hint: "Inspect /openapi.json or /docs for available endpoints: /api/profile, /api/projects, and /api/projects/{slug}.",
    path,
  });
}

export const GET = handleNotFound;
export const POST = handleNotFound;
export const PUT = handleNotFound;
export const PATCH = handleNotFound;
export const DELETE = handleNotFound;
export const OPTIONS = handleNotFound;
