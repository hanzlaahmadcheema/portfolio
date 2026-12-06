# Portfolio Roadmap Report

**Reviewed:** 6 December 2026
**Repository:** `portfolio`
**Scope:** Local code/content review, public repository evidence, and available Vercel account metadata. No deployment or external profile edits were made.

## Summary

The repository now contains the local implementation for the four roadmap phases: expanded search and AI-readable content, ten case-study routes, four service pages, three engineering articles, three JSON API routes, and four interactive tools plus their index. Conversion events are wired through `@vercel/analytics` with a minimal event payload. The user confirmed Web Analytics is enabled in Vercel; `Analytics` and `SpeedInsights` are mounted in the root layout. Data collection for these code integrations starts after this version is deployed.

BrowserOS is now connected and live checks are complete against the current production version. That deployment does **not** include the local changes: the sitemap still lists only five URLs, the resume and `llms.txt` show old copy, and `/case-studies`, `/services`, and `/api/profile` return 404. The production homepage is indexed, but Search Console reports five other known pages not indexed. The local work is not deployed; no deployment was authorized.

## Phase status

| Phase | Local work completed | Still open |
| --- | --- | --- |
| **1 · Technical foundation** | Source review passed for robots, sitemap, Markdown resume, canonical metadata, and JSON-LD. Live `robots.txt` allows all crawlers; live homepage canonical is `https://hanzlaahmad.com/`, with valid `Person`, `ProfessionalService`, `ItemList`, `WebSite`, `ProfilePage`, and `FAQPage` JSON-LD. Search Console confirms the homepage is indexed. | Live sitemap is submitted and status is Success, but it was last read Dec 4 and reports 3 discovered URLs. Search Console shows 5 not indexed (3 redirect, 2 discovered-not-indexed) and 1 indexed. Mobile and desktop field Core Web Vitals have no data. Bing account reports were unavailable. |
| **2 · Search visibility** | Added 10 case-study routes, 4 service pages, homepage discovery links, project-to-case-study links, and related-content links. Replaced unsupported numeric claims in local copy. | The production site still serves its older five-URL sitemap; new case-study and service indexes return 404. Mobile Lighthouse is 100 performance / 96 accessibility; desktop is 100 / 96. No verified product screenshots or measured project outcomes were available. |
| **3 · AI discoverability** | Expanded the local `llms.txt` and `llms-full.txt`; added profile, project-index, and per-project JSON endpoints; added 3 engineering articles. | Live `llms.txt` still serves the previous copy. GitHub and LinkedIn were not updated; AI citations/referrals were not measurable in connected tools. |
| **4 · Portfolio differentiation** | Added local portfolio Q&A search, job-description keyword matcher, keyboard-operable engineering graph, reconciliation calculator, and recruiter/client/resume conversion hooks. | These routes are local-only and not live. Vercel Web Analytics is disabled, so conversion event collection needs project enablement and a deployment. Vercel documents custom events as available on Pro and Enterprise plans ([custom events](https://vercel.com/docs/analytics/custom-events), [setup guide](https://vercel.com/docs/analytics/quickstart)). |

## Implementation inventory

- **Case studies:** `/case-studies` and 10 project pages. Content distinguishes repository-documented features from measured outcomes. ReqForge has a deliberately limited case study because its public README does not substantiate architecture details.
- **Services:** `/services` and pages for web platforms, AI workflows, Linux daemons/IPC, and retail/data systems.
- **Articles:** `/articles` and 3 original engineering articles linked to relevant case studies.
- **Structured endpoints:** `/api/profile`, `/api/projects`, and `/api/projects/{slug}`.
- **Tools:** `/tools`, `/ask-my-portfolio`, `/job-matcher`, `/engineering-graph`, and `/engineering-playground`. Q&A and matching are local heuristics; they do not send user text to an AI service.
- **Conversion events:** `conversion_intent`, `contact_form_success`, and `resume_download`. Payloads contain only bounded categories (audience, channel, placement, inquiry type, or file format); they do not include names, email addresses, contact messages, or job-description text.

## Evidence and content corrections

The public GitHub READMEs for WA-Agent, Franchise Expense Management System, Pepsi Stock Balance, and ReqForge were used as the evidence boundary for portfolio claims. The Franchise project stack was corrected to React/Vite and Firebase Authentication/Cloud Firestore/Functions. The Pepsi project now describes documented route movement and variance features and lists SQLite/PostgreSQL support. Unsupported numeric claims such as percentage reductions, zero mismatches, throughput, Lighthouse scores, uptime, latency, and unverified repository counts were removed or reframed in local copy. The visible resume page and `public/resume.md` were aligned for contact and selected project details.

## Live checks (6 December 2026)

- **robots.txt:** HTTP page rendered successfully; `User-Agent: *`, `Allow: /`, and `Sitemap: https://hanzlaahmad.com/sitemap.xml`.
- **sitemap.xml:** The deployed XML contains only 5 URLs (home, projects, resume, about, privacy), with last modified dates of Dec 4, 2026. Search Console reports the sitemap as Success, last read Dec 4, and 3 discovered URLs.
- **Canonical and structured data:** The live homepage has a self-canonical HTTPS root, a description meta tag, viewport meta, and two valid JSON-LD script blocks. The graph contains `Person`, `ProfessionalService`, `ItemList`, `WebSite`, and `ProfilePage`; the second block is `FAQPage`.
- **Google Search Console:** URL Inspection says the homepage is on Google. Page indexing reports 5 not indexed pages across 2 reasons: 3 “Page with redirect” (validation failed) and 2 “Discovered - currently not indexed” (validation started), plus 1 indexed page. The homepage report showed 1 click and 63 impressions from Oct 25–Dec 3, 2026 (average CTR 1.6%, average position 8.3). Breadcrumb and profile-page enhancements each show 2 valid, 0 invalid.
- **Core Web Vitals field data:** Search Console and PageSpeed Insights both report no real-user data in the last 90 days for mobile or desktop.
- **PageSpeed Insights / Lighthouse 13.6.0:** Captured Dec 6, 2026 at 3:52 AM GMT+5. Mobile (Moto G Power, slow 4G): performance 100, accessibility 96, best practices 100, SEO 100; FCP 1.1s, LCP 1.1s, TBT 30ms, CLS 0.011, Speed Index 2.0s. Desktop: performance 100, accessibility 96, best practices 100, SEO 100; FCP 0.3s, LCP 0.3s, TBT 0ms, CLS 0.001, Speed Index 1.0s. These are lab scores for the current deployed homepage, not the un-deployed local changes.
- **Bing Webmaster Tools:** The public landing page loaded and showed “Sign Up to see more insights”; no authenticated property/index report was available.
- **Live/local parity:** `/case-studies`, `/services`, and `/api/profile` currently return the site's 404 page. `resume.md` and `llms.txt` still serve old content, including claims removed from the local copy.

The GitHub profile README was reviewed for identity and stack consistency. External editing was not performed. LinkedIn profile access was not available. Suggested canonical details for future synchronization:

- **Name:** Hanzla Ahmad
- **Headline:** Full-Stack & Systems Software Engineer
- **Focus:** Web platforms, Linux services, AI workflows, and operational data systems
- **Contact:** `hello@hanzlaahmad.com` · `linkedin.com/in/hanzlaahmadcheema` · `github.com/hanzlaahmadcheema`
- **Primary stack wording:** Next.js, React, TypeScript, Node.js, Python, Linux, PostgreSQL, SQLite, Firebase, and AI workflows. Use a project-specific stack where it differs.

## Access and verification limits

- **BrowserOS:** Connected at `http://127.0.0.1:9010/mcp`; used an agent-owned tab group. The user's existing tabs were left untouched.
- **Google/Bing indexing:** Google Search Console was available. Bing Webmaster Tools exposed only its public landing page; the authenticated property dashboard was unavailable.
- **Vercel:** Read-only project lookup found a project named `portfolio`. The user later confirmed Web Analytics is enabled in Vercel. The local root layout now mounts Web Analytics and Speed Insights; data from these integrations requires a deployment. No deployment was performed.
- **Analytics plan:** Vercel's current custom-events documentation says custom events are available on Pro and Enterprise plans. The account plan was not confirmed.
- **Screenshots/results:** The reviewed public project repositories did not contain appropriate product screenshots or measured business/performance results. No mock screenshots or invented measurements were added.
- **Resume binaries:** `resume.pdf` and `resume.docx` remain separate existing assets and were not regenerated from the updated Markdown/page copy.
- **Verification:** `pnpm exec tsc --noEmit` passed before the final footer fix. Targeted ESLint checks passed for the new routes/tools and analytics integration. The full `pnpm lint` command fails on existing errors, including issues in `floating-dock.tsx`, `terminal-modal.tsx`, and `theme-provider.tsx`. A prior `pnpm build` attempt was blocked when the sandbox denied Turbopack's local process port bind. A subsequent Vercel build showed that the footer is also imported by a Client Component, so server-only cache APIs cannot be used there. The year now initializes from a deterministic fallback and updates in a client effect. The build has not been rerun after this fix. Live BrowserOS checks and Lighthouse were run against production; local changes remain undeployed.

## Recommended follow-up

1. Review and deploy the local changes; the tested production site is still the previous version.
2. After deployment, submit the updated sitemap in Search Console and inspect the new case-study, service, and API routes. Review the five existing indexing exclusions, especially the redirect entries.
3. Sign in to Bing Webmaster Tools and add/verify the domain before checking Bing indexing.
4. After deployment, verify Web Analytics pageviews/custom events and Speed Insights metrics in Vercel. Confirm plan eligibility for custom events.
5. Supply genuine project screenshots and validated outcome measurements; update case studies without extrapolating results.
6. Review the canonical profile details above, then synchronize GitHub and LinkedIn manually or with explicit account access.
7. Regenerate the PDF/DOCX resume assets from their source so they match the updated web and Markdown resumes.
