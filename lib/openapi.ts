import { DATA } from "@/data/resume";
import { CASE_STUDIES } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

/**
 * Generates the OpenAPI 3.0.3 specification for Hanzla Ahmad's public portfolio
 * and agent-readiness API. Every operation includes a unique operationId,
 * description, typed parameters, and explicit response schemas for LLM function calling.
 */
export function buildOpenApiSpec() {
  const sampleSlug = CASE_STUDIES[0]?.slug ?? "wa-agent-deterministic-whatsapp-control-plane";

  return {
    openapi: "3.0.3",
    info: {
      title: "Hanzla Ahmad Portfolio & Agent API",
      version: "1.0.0",
      description:
        "Public read-only JSON and Markdown API for Hanzla Ahmad's engineering profile, skills, services, and featured project case studies. All endpoints are unauthenticated, cacheable (Cache-Control: public, max-age=3600), and return structured JSON errors with resolution hints.",
      contact: {
        name: DATA.name,
        email: DATA.contact.email,
        url: SITE_URL,
      },
      license: {
        name: "MIT",
        url: `${SITE_URL}/privacy`,
      },
    },
    externalDocs: {
      description: "API & Agent Documentation",
      url: `${SITE_URL}/docs`,
    },
    servers: [
      {
        url: SITE_URL,
        description: "Production server",
      },
    ],
    tags: [
      {
        name: "Profile",
        description: "Engineer profile, contact channels, capabilities, and social links.",
      },
      {
        name: "Projects",
        description: "Featured engineering case studies and technical architecture metadata.",
      },
      {
        name: "Agent Context",
        description: "Markdown and discovery documents designed for LLM and agent ingestion.",
      },
    ],
    paths: {
      "/api/profile": {
        get: {
          operationId: "getProfile",
          tags: ["Profile"],
          summary: "Get engineer profile and capabilities",
          description:
            "Returns Hanzla Ahmad's structured profile including headline, summary, location, contact links, technical skills, freelance capabilities, and related machine-readable endpoints.",
          responses: {
            "200": {
              description: "Structured engineer profile",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ProfileResponse" },
                },
              },
            },
            "405": {
              description: "Unsupported HTTP method",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ApiErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/api/projects": {
        get: {
          operationId: "listProjects",
          tags: ["Projects"],
          summary: "List featured engineering projects",
          description:
            "Returns the catalog of featured engineering case studies with stack details, documented proof points, architecture notes, and repository links. Supports optional filtering by category, technology, and limit.",
          parameters: [
            {
              name: "category",
              in: "query",
              required: false,
              description: "Case-insensitive substring filter on project category.",
              schema: { type: "string", minLength: 1, maxLength: 80 },
            },
            {
              name: "technology",
              in: "query",
              required: false,
              description: "Case-insensitive filter matching any technology in the project stack.",
              schema: { type: "string", minLength: 1, maxLength: 80 },
            },
            {
              name: "limit",
              in: "query",
              required: false,
              description: "Maximum number of projects to return (1 to 50).",
              schema: { type: "integer", minimum: 1, maximum: 50 },
            },
          ],
          responses: {
            "200": {
              description: "List of featured projects",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ProjectsListResponse" },
                },
              },
            },
            "400": {
              description: "Invalid query parameter",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ApiErrorResponse" },
                },
              },
            },
            "405": {
              description: "Unsupported HTTP method",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ApiErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/api/projects/{slug}": {
        get: {
          operationId: "getProjectBySlug",
          tags: ["Projects"],
          summary: "Get a single featured project by slug",
          description:
            "Returns detailed architecture, documented signals, technologies, and external links for a specific featured project case study.",
          parameters: [
            {
              name: "slug",
              in: "path",
              required: true,
              description: `URL slug of the featured project (for example, "${sampleSlug}").`,
              schema: { type: "string", minLength: 1, maxLength: 120 },
              example: sampleSlug,
            },
          ],
          responses: {
            "200": {
              description: "Project details",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ProjectDetailResponse" },
                },
              },
            },
            "404": {
              description: "Project slug not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ApiErrorResponse" },
                },
              },
            },
            "405": {
              description: "Unsupported HTTP method",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ApiErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/llms.txt": {
        get: {
          operationId: "getLlmsIndex",
          tags: ["Agent Context"],
          summary: "Get concise LLM portfolio index",
          description:
            "Returns a Markdown index of Hanzla Ahmad's services, contact links, and machine-readable endpoints following the llms.txt convention.",
          responses: {
            "200": {
              description: "Markdown index document",
              content: {
                "text/markdown": {
                  schema: { type: "string" },
                },
              },
            },
          },
        },
      },
      "/llms-full.txt": {
        get: {
          operationId: "getLlmsFullDossier",
          tags: ["Agent Context"],
          summary: "Get complete LLM engineering dossier",
          description:
            "Returns the full Markdown dossier including work history, skills, featured case studies, and the complete repository archive.",
          responses: {
            "200": {
              description: "Full Markdown dossier",
              content: {
                "text/markdown": {
                  schema: { type: "string" },
                },
              },
            },
          },
        },
      },
      "/resume.md": {
        get: {
          operationId: "getResumeMarkdown",
          tags: ["Agent Context"],
          summary: "Get ATS-ready Markdown resume",
          description:
            "Returns Hanzla Ahmad's structured resume in plain Markdown format.",
          responses: {
            "200": {
              description: "Markdown resume",
              content: {
                "text/markdown": {
                  schema: { type: "string" },
                },
              },
            },
          },
        },
      },
    },
    components: {
      schemas: {
        ProfileResponse: {
          type: "object",
          required: ["schemaVersion", "type", "name", "headline", "url", "contact", "skills", "services", "endpoints"],
          properties: {
            schemaVersion: { type: "string", example: "1.0" },
            type: { type: "string", example: "Person" },
            name: { type: "string", example: DATA.name },
            alternateName: { type: "string", example: DATA.alias },
            headline: { type: "string", example: DATA.headline },
            summary: {
              type: "array",
              items: { type: "string" },
            },
            url: { type: "string", format: "uri", example: SITE_URL },
            location: { type: "string", example: DATA.location },
            contact: {
              type: "object",
              properties: {
                email: { type: "string", format: "email" },
                phone: { type: "string" },
                whatsapp: { type: "string", format: "uri" },
              },
            },
            profiles: {
              type: "object",
              additionalProperties: { type: "string", format: "uri" },
            },
            skills: {
              type: "array",
              items: { type: "string" },
            },
            services: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                  technologies: { type: "array", items: { type: "string" } },
                },
              },
            },
            endpoints: {
              type: "object",
              properties: {
                projects: { type: "string", format: "uri" },
                docs: { type: "string", format: "uri" },
                openapi: { type: "string", format: "uri" },
                apiCatalog: { type: "string", format: "uri" },
                llms: { type: "string", format: "uri" },
                fullContext: { type: "string", format: "uri" },
              },
            },
          },
        },
        ProjectLink: {
          type: "object",
          required: ["type", "url"],
          properties: {
            type: { type: "string", example: "Source" },
            url: { type: "string", format: "uri" },
          },
        },
        ProjectSummary: {
          type: "object",
          required: ["slug", "name", "description", "category", "date", "technologies", "caseStudy", "links"],
          properties: {
            slug: { type: "string", example: sampleSlug },
            name: { type: "string" },
            description: { type: "string" },
            category: { type: "string" },
            date: { type: "string" },
            technologies: { type: "array", items: { type: "string" } },
            documentedSignals: { type: "array", items: { type: "string" } },
            architecture: { type: "string" },
            caseStudy: { type: "string", format: "uri" },
            links: { type: "array", items: { $ref: "#/components/schemas/ProjectLink" } },
          },
        },
        ProjectsListResponse: {
          type: "object",
          required: ["schemaVersion", "type", "name", "url", "itemCount", "projects"],
          properties: {
            schemaVersion: { type: "string", example: "1.0" },
            type: { type: "string", example: "ItemList" },
            name: { type: "string" },
            url: { type: "string", format: "uri" },
            itemCount: { type: "integer", minimum: 0 },
            projects: {
              type: "array",
              items: { $ref: "#/components/schemas/ProjectSummary" },
            },
          },
        },
        ProjectDetailResponse: {
          type: "object",
          required: ["schemaVersion", "type", "name", "description", "category", "date", "technologies", "url", "links"],
          properties: {
            schemaVersion: { type: "string", example: "1.0" },
            type: { type: "string", example: "SoftwareSourceCode" },
            name: { type: "string" },
            description: { type: "string" },
            category: { type: "string" },
            date: { type: "string" },
            technologies: { type: "array", items: { type: "string" } },
            documentedSignals: { type: "array", items: { type: "string" } },
            architecture: { type: "string" },
            url: { type: "string", format: "uri" },
            links: { type: "array", items: { $ref: "#/components/schemas/ProjectLink" } },
          },
        },
        ApiErrorDetail: {
          type: "object",
          required: ["code", "message", "hint", "status", "docs"],
          properties: {
            code: { type: "string", example: "PROJECT_NOT_FOUND" },
            message: { type: "string", example: "No featured project matched the requested slug." },
            hint: { type: "string", example: "Fetch GET /api/projects to list valid project slugs." },
            status: { type: "integer", example: 404 },
            path: { type: "string", example: "/api/projects/unknown" },
            details: { type: "object", additionalProperties: true },
            docs: { type: "string", format: "uri", example: `${SITE_URL}/docs` },
          },
        },
        ApiErrorResponse: {
          type: "object",
          required: ["schemaVersion", "error"],
          properties: {
            schemaVersion: { type: "string", example: "1.0" },
            error: { $ref: "#/components/schemas/ApiErrorDetail" },
          },
        },
      },
    },
  };
}
