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

## Endpoints

| Route | What it is |
| --- | --- |
| `GET /` | Human UI: searchable directory grouped by domain, with status, version, constraints, canonical snippet, schema download. Has JSON-LD and a canonical link to https://open-protocols.shafq.dev/ |
| `GET /llms.txt` | Agent master index: `intent -> protocol_id -> https://open-protocols.shafq.dev/api/protocols/{id}` routing table |
| `GET /llms-full.txt` | Full Markdown dump of all 8 protocols: rules plus snippets. For smaller AI models that need the full text in one read |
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

## Protocols (seed catalog)

OpenAPI 3.1, RFC 9457, AsyncAPI 3.0 + CloudEvents 1.0, MCP, OAuth 2.1 + OIDC, OpenTelemetry, JSON Schema 2020-12, gRPC / proto3. Each lives in `protocols/*.md` (YAML frontmatter validated with Zod at build time) with a local cached schema in `schemas/*.json`. Schemas are simplified but valid and used for offline ajv validation — no remote fetch at runtime. All 8 official spec URLs were cross-checked against the Awesome Open Standards list (see credit below) and match.

## Planned expansion (not yet seeded)

These are planned only. They are not in the catalog yet. Each was verified to exist as an open standard in the Awesome Open Standards list. Propose one via CONTRIBUTING.md.

| Standard | Official spec |
| --- | --- |
| GraphQL | https://spec.graphql.org |
| JWT (RFC 7519) | https://www.rfc-editor.org/rfc/rfc7519 |
| WebAuthn | https://www.w3.org/TR/webauthn/ |
| JSON-RPC | https://www.jsonrpc.org/specification |
| WebSocket (RFC 6455) | https://www.rfc-editor.org/rfc/rfc6455 |
| TOML | https://toml.io |
| YAML | https://yaml.org/spec/ |
| JSON-LD | https://www.w3.org/TR/json-ld/ |
| MQTT | https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html |
| Semantic Versioning | https://semver.org |
| CycloneDX | https://cyclonedx.org/specification/overview/ |
| Language Server Protocol | https://microsoft.github.io/language-server-protocol/ |

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [pull request template](.github/PULL_REQUEST_TEMPLATE.md). A new standard must cite its official spec URL, version, must/must-not rules, schema, and snippet. A maintainer checks it against the official spec.

## Tests

```bash
npm test   # vitest: protocol validation, /llms.txt, /llms-full.txt, API contracts, MCP tools, discovery endpoints
```

## Credit

Inspiration and cross-check source for the expansion list: [Awesome Open Standards](https://github.com/kaypee90/awesome-open-standards) by kaypee90 (CC0). Not a fork; this repo is original code.
