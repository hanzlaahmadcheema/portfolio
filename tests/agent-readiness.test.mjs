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

  it("negotiates text/markdown on discovery routes (/case-studies, /services, /articles, /tools)", async () => {
    for (const path of [
      "/case-studies",
      "/case-studies/wa-agent-deterministic-whatsapp-control-plane",
      "/services",
      "/services/ai-automation",
      "/articles",
      "/articles/deterministic-control-plane-for-cli-agents",
      "/tools",
    ]) {
      const res = await fetch(`${BASE_URL}${path}`, {
        headers: { Accept: "text/markdown" },
      });
      assert.equal(res.status, 200, `${path} should return 200 for text/markdown`);
      assert.match(res.headers.get("content-type") ?? "", /text\/markdown/i);
      assert.match(res.headers.get("vary") ?? "", /accept/i);
    }
  });
});
