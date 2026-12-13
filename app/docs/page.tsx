import type { Metadata } from "next";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { CASE_STUDIES } from "@/lib/content";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Hanzla Ahmad API & Agent Documentation",
    description:
      "Public API documentation, OpenAPI 3.0.3 specification, authentication model, endpoints, and structured JSON error format for hanzlaahmad.com.",
    canonical: `${SITE_URL}/docs`,
    markdownAlternate: "/llms.txt",
  }),
  title: {
    absolute: "Hanzla Ahmad API & Agent Documentation",
  },
};

const ENDPOINTS = [
  {
    method: "GET",
    path: "/api/profile",
    operationId: "getProfile",
    summary: "Engineer profile, contact links, skills, services, and discovery URLs.",
  },
  {
    method: "GET",
    path: "/api/projects",
    operationId: "listProjects",
    summary: "Featured engineering case studies. Supports ?category=, ?technology=, and ?limit=1..50.",
  },
  {
    method: "GET",
    path: "/api/projects/{slug}",
    operationId: "getProjectBySlug",
    summary: "Detailed architecture, proof points, and links for a single project slug.",
  },
  {
    method: "GET",
    path: "/openapi.json",
    operationId: "—",
    summary: "OpenAPI 3.0.3 machine-readable specification with operationIds and JSON schemas.",
  },
  {
    method: "GET",
    path: "/.well-known/api-catalog",
    operationId: "—",
    summary: "RFC 9727 API catalog linkset linking OpenAPI spec, docs, and JSON endpoints.",
  },
  {
    method: "GET",
    path: "/llms.txt",
    operationId: "getLlmsIndex",
    summary: "Concise Markdown index for LLM agents and search crawlers.",
  },
  {
    method: "GET",
    path: "/llms-full.txt",
    operationId: "getLlmsFullDossier",
    summary: "Complete Markdown engineering dossier, work history, and repository archive.",
  },
  {
    method: "GET",
    path: "/resume.md",
    operationId: "getResumeMarkdown",
    summary: "ATS-ready structured resume in plain Markdown.",
  },
];

export default function DocsPage() {
  const sampleSlug = CASE_STUDIES[0]?.slug ?? "wa-agent-deterministic-whatsapp-control-plane";

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500">
          <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800 dark:text-slate-200">API Documentation</span>
        </nav>

        <header className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Public API &amp; Agent Readiness
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Hanzla Ahmad API &amp; Agent Documentation
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Public read-only JSON, OpenAPI 3.0.3, and Markdown endpoints for {DATA.name}&apos;s
            engineering portfolio. Base URL:{" "}
            <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">
              {SITE_URL}
            </code>
          </p>
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono">
            <a
              href="/openapi.json"
              className="px-3 py-1.5 rounded-lg bg-sky-600 text-white hover:bg-sky-500 dark:bg-cyan-600 dark:hover:bg-cyan-500 font-semibold"
            >
              OpenAPI Spec (/openapi.json)
            </a>
            <a
              href="/.well-known/api-catalog"
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-cyan-500"
            >
              API Catalog (/.well-known/api-catalog)
            </a>
            <a
              href="/llms.txt"
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-cyan-500"
            >
              llms.txt
            </a>
          </div>
        </header>

        <section className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Authentication &amp; Caching
          </h2>
          <p>
            All documented endpoints are <strong>public and read-only</strong>. No API key, OAuth
            token, or session cookie is required. Responses include{" "}
            <code className="font-mono text-xs px-1 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">
              Cache-Control: public, max-age=3600, stale-while-revalidate=86400
            </code>{" "}
            and only allow <code className="font-mono text-xs">GET</code>,{" "}
            <code className="font-mono text-xs">HEAD</code>, and{" "}
            <code className="font-mono text-xs">OPTIONS</code>.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Endpoints
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-900/80 font-mono text-xs text-slate-600 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Path</th>
                  <th className="px-4 py-3">Operation ID</th>
                  <th className="px-4 py-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {ENDPOINTS.map((ep) => (
                  <tr key={ep.path} className="bg-white/60 dark:bg-[#0D1322]/60">
                    <td className="px-4 py-3 font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      {ep.method}
                    </td>
                    <td className="px-4 py-3 font-mono whitespace-nowrap">{ep.path}</td>
                    <td className="px-4 py-3 font-mono text-slate-500">{ep.operationId}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{ep.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Example Requests
          </h2>
          <pre className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 p-4 text-xs font-mono leading-relaxed">
{`# 1. Fetch engineer profile and discovery endpoints
curl -s ${SITE_URL}/api/profile | jq .

# 2. Filter featured projects by technology and limit
curl -s "${SITE_URL}/api/projects?technology=typescript&limit=3" | jq .

# 3. Fetch a single project case study
curl -s ${SITE_URL}/api/projects/${sampleSlug} | jq .

# 4. Request Markdown instead of HTML on any page
curl -s -H "Accept: text/markdown" ${SITE_URL}/`}
          </pre>
        </section>

        <section className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Structured JSON Error Responses
          </h2>
          <p>
            Every invalid API request, unknown slug, unsupported HTTP method (<code className="font-mono text-xs">405</code>),
            or unknown <code className="font-mono text-xs">/api/*</code> route returns{" "}
            <code className="font-mono text-xs">application/json</code> with an error code, message,
            and actionable resolution hint:
          </p>
          <pre className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 p-4 text-xs font-mono leading-relaxed">
{`{
  "schemaVersion": "1.0",
  "error": {
    "code": "PROJECT_NOT_FOUND",
    "message": "No featured project matched slug \\"unknown\\".",
    "hint": "Fetch GET /api/projects to list all available project slugs.",
    "status": 404,
    "path": "/api/projects/unknown",
    "docs": "${SITE_URL}/docs"
  }
}`}
          </pre>
        </section>

        <section className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-6 text-sm text-slate-600 dark:text-slate-400">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Related Resources
          </h2>
          <div className="flex flex-wrap gap-4 font-mono text-xs">
            <a href="/openapi.json" className="underline hover:text-emerald-500">
              /openapi.json
            </a>
            <a href="/.well-known/api-catalog" className="underline hover:text-emerald-500">
              /.well-known/api-catalog
            </a>
            <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-emerald-500">
              GitHub ({DATA.alias})
            </a>
            <Link href="/tools" className="underline hover:text-emerald-500">
              Interactive Tools
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
