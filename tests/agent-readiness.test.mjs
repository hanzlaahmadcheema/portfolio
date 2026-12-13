import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const PORT = 3011;
const BASE_URL = `http://127.0.0.1:${PORT}`;

let server;

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

describe("Agent-readiness & AI SEO endpoints", () => {
  before(async () => {
    server = spawn("pnpm", ["start", "-p", String(PORT)], {
      stdio: "ignore",
      detached: false,
    });
    await waitForServer(`${BASE_URL}/llms.txt`);
  });

  after(() => {
    if (server) {
      server.kill("SIGTERM");
    }
  });

  it("serves /llms.txt with when-to-use guidance and markdown content type", async () => {
    const res = await fetch(`${BASE_URL}/llms.txt`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /text\/markdown/i);
    const body = await res.text();
    assert.match(body, /## When to Use This/i);
    assert.match(body, /llms-full\.txt/);
    assert.match(body, /resume\.md/);
  });

  it("serves /llms-full.txt with full portfolio markdown", async () => {
    const res = await fetch(`${BASE_URL}/llms-full.txt`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /text\/markdown/i);
    const body = await res.text();
    assert.ok(body.length > 2000, "Expected /llms-full.txt to contain full portfolio");
    assert.match(body, /## Public Repository Archive/);
  });

  it("negotiates text/markdown on / with Vary: Accept", async () => {
    const res = await fetch(`${BASE_URL}/`, {
      headers: { Accept: "text/markdown" },
    });
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /text\/markdown/i);
    assert.match(res.headers.get("vary") ?? "", /accept/i);
    const body = await res.text();
    assert.match(body, /# Hanzla Ahmad/);
  });

  it("serves text/html on / for browser Accept: text/html with Vary: Accept", async () => {
    const res = await fetch(`${BASE_URL}/`, {
      headers: { Accept: "text/html" },
    });
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /text\/html/i);
    assert.match(res.headers.get("vary") ?? "", /accept/i);
    const html = await res.text();
    assert.match(html, /"PostalAddress"/);
    assert.match(html, /"contactPoint"/);
    assert.match(html, /"FAQPage"/);
  });

  it("returns HTTP 404 with Markdown error body for nonexistent paths when Accept: text/markdown", async () => {
    const res = await fetch(`${BASE_URL}/__ora-404-probe-cd6x3jmk`, {
      headers: { Accept: "text/markdown" },
    });
    assert.equal(res.status, 404);
    assert.match(res.headers.get("content-type") ?? "", /text\/markdown/i);
    assert.match(res.headers.get("vary") ?? "", /accept/i);
    const body = await res.text();
    assert.ok(body.length >= 20);
    assert.match(body, /llms\.txt/);
    assert.match(body, /sitemap\.xml/);
  });

  it("serves /resume with Person and ProfilePage JSON-LD", async () => {
    const res = await fetch(`${BASE_URL}/resume`, {
      headers: { Accept: "text/html" },
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /"@type":"Person"/);
    assert.match(html, /"@type":"ProfilePage"/);
  });

  it("serves /about and /privacy trust anchor pages with >= 500 characters", async () => {
    for (const path of ["/about", "/privacy"]) {
      const res = await fetch(`${BASE_URL}${path}`, {
        headers: { Accept: "text/html" },
      });
      assert.equal(res.status, 200, `${path} should return 200`);
      const html = await res.text();
      const textOnly = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      assert.ok(
        textOnly.length >= 500,
        `${path} should have >= 500 characters of text`
      );
    }
  });

  it("negotiates text/markdown on discovery routes (/case-studies, /services, /articles, /tools, /docs)", async () => {
    for (const path of [
      "/case-studies",
      "/case-studies/wa-agent-deterministic-whatsapp-control-plane",
      "/services",
      "/services/ai-automation",
      "/articles",
      "/articles/deterministic-control-plane-for-cli-agents",
      "/tools",
      "/docs",
    ]) {
      const res = await fetch(`${BASE_URL}${path}`, {
        headers: { Accept: "text/markdown" },
      });
      assert.equal(res.status, 200, `${path} should return 200 for text/markdown`);
      assert.match(res.headers.get("content-type") ?? "", /text\/markdown/i);
      assert.match(res.headers.get("vary") ?? "", /accept/i);
    }
  });

  it("publishes a valid OpenAPI 3.0.3 spec at /openapi.json with unique operationIds and schemas", async () => {
    const res = await fetch(`${BASE_URL}/openapi.json`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /application\/json/i);
    const spec = await res.json();
    assert.equal(spec.openapi, "3.0.3");
    assert.ok(spec.paths["/api/profile"]?.get?.operationId);
    assert.ok(spec.paths["/api/projects"]?.get?.operationId);
    assert.ok(spec.paths["/api/projects/{slug}"]?.get?.operationId);
    assert.ok(spec.components?.schemas?.ApiErrorResponse);

    const operationIds = Object.values(spec.paths)
      .flatMap((pathItem) => Object.values(pathItem))
      .map((op) => op.operationId)
      .filter(Boolean);
    assert.equal(new Set(operationIds).size, operationIds.length, "operationIds must be unique");
  });

  it("publishes an RFC 9727 API catalog at /.well-known/api-catalog", async () => {
    const res = await fetch(`${BASE_URL}/.well-known/api-catalog`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /application\/linkset\+json/i);
    const body = await res.json();
    assert.ok(Array.isArray(body.linkset) && body.linkset.length >= 1);
    const entry = body.linkset[0];
    assert.match(entry["service-desc"]?.[0]?.href ?? "", /\/openapi\.json$/);
    assert.match(entry["service-doc"]?.[0]?.href ?? "", /\/docs$/);
  });

  it("serves /docs with API title, heading, auth, endpoints, and examples, and links it from / and /llms.txt", async () => {
    const [docsRes, homeRes, llmsRes] = await Promise.all([
      fetch(`${BASE_URL}/docs`, { headers: { Accept: "text/html" } }),
      fetch(`${BASE_URL}/`, { headers: { Accept: "text/html" } }),
      fetch(`${BASE_URL}/llms.txt`),
    ]);

    assert.equal(docsRes.status, 200);
    const docsHtml = await docsRes.text();
    assert.match(docsHtml, /<title>Hanzla Ahmad API &amp; Agent Documentation<\/title>/);
    assert.match(docsHtml, /<h1[^>]*>Hanzla Ahmad API &amp; Agent Documentation<\/h1>/);
    assert.match(docsHtml, /Authentication/i);
    assert.match(docsHtml, /\/api\/profile/);

    assert.equal(homeRes.status, 200);
    const homeHtml = await homeRes.text();
    assert.match(homeHtml, /href="\/docs"/);
    assert.match(homeHtml, /href="\/openapi\.json"/);
    assert.match(homeHtml, /https:\/\/github\.com\/hanzlaahmadcheema/);

    assert.equal(llmsRes.status, 200);
    const llmsTxt = await llmsRes.text();
    assert.match(llmsTxt, /\/docs/);
    assert.match(llmsTxt, /\/openapi\.json/);
    assert.match(llmsTxt, /\/\.well-known\/api-catalog/);
  });

  it("returns structured JSON error responses with code, message, and hint", async () => {
    const notFoundSlug = await fetch(`${BASE_URL}/api/projects/nonexistent-slug`);
    assert.equal(notFoundSlug.status, 404);
    assert.match(notFoundSlug.headers.get("content-type") ?? "", /application\/json/i);
    const slugBody = await notFoundSlug.json();
    assert.equal(slugBody.error?.code, "PROJECT_NOT_FOUND");
    assert.ok(slugBody.error?.message);
    assert.ok(slugBody.error?.hint);

    const badLimit = await fetch(`${BASE_URL}/api/projects?limit=invalid`);
    assert.equal(badLimit.status, 400);
    const badLimitBody = await badLimit.json();
    assert.equal(badLimitBody.error?.code, "INVALID_QUERY_PARAMETER");
    assert.ok(badLimitBody.error?.hint);

    const unknownApi = await fetch(`${BASE_URL}/api/unknown-endpoint`);
    assert.equal(unknownApi.status, 404);
    const unknownApiBody = await unknownApi.json();
    assert.equal(unknownApiBody.error?.code, "ENDPOINT_NOT_FOUND");

    const methodNotAllowed = await fetch(`${BASE_URL}/api/profile`, { method: "POST" });
    assert.equal(methodNotAllowed.status, 405);
    assert.match(methodNotAllowed.headers.get("allow") ?? "", /GET/);
    const methodBody = await methodNotAllowed.json();
    assert.equal(methodBody.error?.code, "METHOD_NOT_ALLOWED");

    const jsonNotFound = await fetch(`${BASE_URL}/__ora-json-404-probe`, {
      headers: { Accept: "application/json" },
    });
    assert.equal(jsonNotFound.status, 404);
    const jsonNotFoundBody = await jsonNotFound.json();
    assert.equal(jsonNotFoundBody.error?.code, "ROUTE_NOT_FOUND");
  });

  it("supports query filtering on /api/projects", async () => {
    const res = await fetch(`${BASE_URL}/api/projects?limit=2`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.itemCount, 2);
    assert.equal(body.projects.length, 2);
  });
});
