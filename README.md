# Open Protocol Gateway

Canonical site: **https://open-protocols.shafq.dev**

Single mandatory point of entry for AI coding agents. It stops architectural hallucinations. Before an agent designs or generates code, it must find the approved open protocol, fetch its contract, follow its rules, and validate its output.

How to use it. Step 1: search. Step 2: get contract. Step 3: validate. That is the whole rule.

## Run locally

```bash
npm install
npm run build   # tsc + Zod-validates protocols/ + writes dist/protocols.json, dist/llms.txt, dist/llms-full.txt
npm start       # serves on http://localhost:8787
# or, for development:
npm run dev
```

Live site: https://open-protocols.shafq.dev — MCP server: https://open-protocols.shafq.dev/mcp

## Deploy (Cloudflare Workers — ON HOLD)

> **Cloudflare deploy is prepared but ON HOLD until after Dec 12 — do not deploy before then.** Shafiq's Cloudflare is paused until December 12th. No deploy, no DNS change, no billing change until he says go. Hosting is Cloudflare Workers. No Netlify.

`wrangler.toml` is deploy-ready: Worker name `open-protocol-gateway`, entry `src/worker.ts` (same Hono app as the Node server), custom domain `open-protocols.shafq.dev`, `workers_dev = false`. MCP runs stateless on Workers (one fresh WebStandard transport per request, no in-memory session state), and the same code path serves `npm start` locally.

When the hold lifts:

```bash
npx wrangler login   # once, to connect your Cloudflare account
npx wrangler deploy --dry-run   # bundle + config check, no deploy
npx wrangler deploy   # deploys to open-protocols.shafq.dev
```

Cost: fits the existing Cloudflare Workers Paid plan ($5/mo, renews Dec 12). Spend limits are $0.01 on Workers and Durable Objects, so usage pauses instead of accruing extra charges. The gateway is a small static-catalog app and should fit inside the included 10M requests / 30M CPU ms, so no extra cost is expected. Do not change any billing or limits.

## Endpoints

| Route | What it is |
| --- | --- |
| `GET /` | Human UI: searchable directory grouped by domain, with status, version, constraints, canonical snippet, schema download. Has JSON-LD and a canonical link to https://open-protocols.shafq.dev/ |
| `GET /llms.txt` | Agent master index: `intent -> protocol_id -> https://open-protocols.shafq.dev/api/protocols/{id}` routing table |
| `GET /llms-full.txt` | Full Markdown dump of all 88 protocols: rules plus snippets. For smaller AI models that need the full text in one read |
| `GET /protocols/{id}.md` | Plain Markdown mirror of one protocol file, e.g. `/protocols/openapi-3.1.md` |
| `GET /api/protocols` | All contracts; filter with `?intent=rest-api`, `?q=auth`, `?domain=apis` |
| `GET /api/protocols/:id` | One contract (strict JSON) |
| `GET /schemas/:id.json` | Local cached JSON Schema for offline validation |
| `GET /agent-rules` | Agent Enforcement Kit (CLAUDE.md, .cursorrules, system-prompt.md) |
| `GET /contribute` | How to propose a new standard (see CONTRIBUTING.md) |
| `GET /robots.txt` | Allows AI search bots: GPTBot, ClaudeBot, Google-Extended, CCBot, ChatGPT-User, anthropic-ai, PerplexityBot |
| `GET /sitemap.xml` | Lists `/`, `/llms.txt`, `/llms-full.txt`, `/api/protocols`, and each protocol page |
| `GET /.well-known/mcp.json` | MCP server info: URL https://open-protocols.shafq.dev/mcp and its 3 tools (also at `/.well-known/agent-capabilities`) |
| `POST /mcp`, `GET /mcp` | Streamable HTTP MCP server |

## MCP tools

- `search_protocols(query)` — Step 1: search. Match a task/intent to approved protocols
- `get_protocol_contract(protocol_id)` — Step 2: get contract. Full rules, anti-patterns, canonical TS boilerplate, schema URL
- `validate_compliance(protocol_id, payload_or_spec)` — Step 3: validate. ajv validation against the local schema, pass/fail diagnostics

## Register the MCP server

Use the live URL `https://open-protocols.shafq.dev/mcp` (or `http://localhost:8787/mcp` when running locally).

### Claude Code

```bash
claude mcp add --transport http open-protocol-gateway https://open-protocols.shafq.dev/mcp
```

Or in `.mcp.json`:

```json
{ "mcpServers": { "open-protocol-gateway": { "type": "http", "url": "https://open-protocols.shafq.dev/mcp" } } }
```

### Cursor

Settings → MCP → Add new global MCP server:

```json
{ "mcpServers": { "open-protocol-gateway": { "url": "https://open-protocols.shafq.dev/mcp" } } }
```

### Codex

In `~/.codex/config.toml`:

```toml
[mcp_servers.open-protocol-gateway]
url = "https://open-protocols.shafq.dev/mcp"
```

Then add `agent-rules/CLAUDE.md` (or `.cursorrules` / `system-prompt.md`) to your repo so the agent is forced to query the gateway first.

## Protocols (full catalog: 88)

The catalog covers all 86 standards from the Awesome Open Standards list, plus RFC 9457 and gRPC/proto3, plus core extras UTF-8 and the WHATWG URL standard. That is 88 protocol files covering 90 standards: the combined files `asyncapi-3.0-cloudevents-1.0` (AsyncAPI + CloudEvents) and `oauth2.1-oidc` (OAuth 2.1 + OpenID Connect) each cover two list entries.

Categories: Data Formats (JSON, HTML-adjacent data, CSV, GeoJSON, YAML, TOML, UUID, UTF-8, Unicode, XML), Documents/Fonts/Media (EPUB, PDF, SVG, PNG, AV1, Opus, FLAC), Web Platform (HTML, CSS, ECMAScript, WebAssembly, WebAuthn, WCAG, ActivityPub), Networking (HTTP, DNS, TCP, TLS, SSH, QUIC, WebSocket, URL, URI), Security/Identity (OAuth 2.1 + OIDC, JWT, SAML, ACME, OpenPGP, X.509, Verifiable Credentials), APIs/Messaging/Dev Tooling (OpenAPI 3.1, GraphQL, gRPC/proto3, AsyncAPI, CloudEvents, MQTT, JSON-RPC, LSP, CycloneDX, SPDX, SARIF, SemVer), Cloud/Containers (OCI Distribution/Image/Runtime), Databases (SQL, ODBC), Systems/Graphics/Compute (ONNX, OpenGL, Vulkan, OpenCL, OpenMP, POSIX), IoT/Industry (CoAP, HL7 FHIR, OPC UA, OCPP, Open Sound Control), Observability (OpenTelemetry), and AI/Agent Tooling (MCP).

Each protocol lives in `protocols/*.md` (YAML frontmatter validated with Zod at build time) with a `## Sources / Citations` section naming the official spec URL, the maintaining standards body, and the version. A local cached schema in `schemas/*.json` exists only where a JSON Schema genuinely applies (21 schemas); other protocols validate against their official spec. Schemas are simplified but valid and used for offline ajv validation — no remote fetch at runtime. Official spec URLs were verified (HTTP 200, or confirmed live where the host blocks automated requests, e.g. iso.org and Khronos registry pages).

Known verification caveats: ISO pages (ISO 8601, SQL, PDF, Open Font Format) and Khronos registry pages (glTF, OpenCL, OpenGL, Vulkan) return 403 to automated HEAD requests but load fine in a browser; their URLs are the correct official pages.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [pull request template](.github/PULL_REQUEST_TEMPLATE.md). A new standard must cite its official spec URL, version, must/must-not rules, schema, and snippet. A maintainer checks it against the official spec.

## Tests

```bash
npm test   # vitest: protocol validation, /llms.txt, /llms-full.txt, API contracts, MCP tools, discovery endpoints
```

## Credit

Inspiration and cross-check source for the expansion list: [Awesome Open Standards](https://github.com/kaypee90/awesome-open-standards) by kaypee90 (CC0). Not a fork; this repo is original code.
