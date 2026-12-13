import { SITE_URL } from "@/lib/seo";

export interface ApiErrorOptions {
  status: number;
  code: string;
  message: string;
  hint: string;
  path?: string;
  details?: Record<string, unknown>;
  headers?: HeadersInit;
}

/**
 * Builds a structured JSON error response with error code, message, and resolution hint
 * so automated clients and AI agents can recover without parsing HTML error pages.
 */
export function buildApiErrorResponse({
  status,
  code,
  message,
  hint,
  path,
  details,
  headers,
}: ApiErrorOptions): Response {
  return Response.json(
    {
      schemaVersion: "1.0",
      error: {
        code,
        message,
        hint,
        status,
        ...(path ? { path } : {}),
        ...(details ? { details } : {}),
        docs: `${SITE_URL}/docs`,
      },
    },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...headers,
      },
    },
  );
}

/**
 * Returns a 405 Method Not Allowed JSON response for read-only API endpoints.
 */
export function methodNotAllowedResponse(
  method: string,
  allowed: string[],
  path: string,
): Response {
  return buildApiErrorResponse({
    status: 405,
    code: "METHOD_NOT_ALLOWED",
    message: `HTTP method ${method} is not supported on ${path}.`,
    hint: `Use one of the allowed methods: ${allowed.join(", ")}.`,
    path,
    details: { allowedMethods: allowed },
    headers: {
      Allow: allowed.join(", "),
    },
  });
}
