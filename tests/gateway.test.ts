import { describe, it, expect } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { buildLlmsTxt, loadProtocols, contractFor } from "../src/protocol.js";
import { createMcpServer, validateCompliance } from "../src/mcp-tools.js";
import app from "../src/index.js";

const SEED_IDS = [
  "asyncapi-3.0-cloudevents-1.0",
  "grpc-proto3",
  "json-schema-2020-12",
  "mcp",
  "oauth2.1-oidc",
  "openapi-3.1",
  "opentelemetry",
  "rfc9457",
];
const IDS = SEED_IDS;

async function callTool(client: Client, name: string, args: Record<string, unknown>) {
  const res = await client.callTool({ name, arguments: args });
  const text = (res.content as { type: string; text?: string }[])[0]?.text ?? "";
  return { res, text };
}

describe("protocol files", () => {
  it("loads and Zod-validates the full catalog (86+ standards)", () => {
    const all = loadProtocols();
    expect(all.length).toBeGreaterThanOrEqual(80);
    for (const id of SEED_IDS) expect(all.map((p) => p.id)).toContain(id);
    for (const id of ["json", "html", "http", "css", "graphql", "sql", "mqtt"]) {
      expect(all.map((p) => p.id)).toContain(id);
    }
    for (const p of all) {
      expect(p.must_rules.length).toBeGreaterThanOrEqual(1);
      expect(p.must_not_rules.length).toBeGreaterThanOrEqual(1);
      expect(p.canonical_snippet.length).toBeGreaterThan(10);
      expect(p.intents.length).toBeGreaterThanOrEqual(1);
      expect(p.official_spec_url).toMatch(/^https:\/\//);
      expect(p.body).toContain("## Sources");
      expect(p.body).toContain(p.official_spec_url);
    }
    // No duplicate ids.
    expect(new Set(all.map((p) => p.id)).size).toBe(all.length);
  });

  it("llms.txt contains every id and a routing table", () => {
    const txt = buildLlmsTxt(loadProtocols());
    for (const p of loadProtocols()) expect(txt).toContain(`/api/protocols/${p.id}`);
    expect(txt).toContain("rest-api");
  });
});

describe("HTTP API (via app.request)", () => {
  it("GET /llms.txt contains every id", async () => {
    const res = await app.request("/llms.txt");
    expect(res.status).toBe(200);
    const txt = await res.text();
    for (const p of loadProtocols()) expect(txt).toContain(p.id);
  });

  it("GET /llms-full.txt contains all protocols with rules and snippets", async () => {
    const res = await app.request("/llms-full.txt");
    expect(res.status).toBe(200);
    const txt = await res.text();
    for (const p of loadProtocols()) expect(txt).toContain(p.id);
    expect(txt).toContain("MUST NOT");
    expect(txt).toContain("open-protocols.shafq.dev");
  });

  it("GET /protocols/openapi-3.1.md serves raw markdown; robots/sitemap/well-known/contribute work", async () => {
    const md = await app.request("/protocols/openapi-3.1.md");
    expect(md.status).toBe(200);
    expect(await md.text()).toContain("openapi-3.1");
    expect((await app.request("/protocols/nope.md")).status).toBe(404);
    const robots = await (await app.request("/robots.txt")).text();
    for (const bot of ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"]) expect(robots).toContain(bot);
    expect(robots).toContain("open-protocols.shafq.dev/sitemap.xml");
    const sitemap = await (await app.request("/sitemap.xml")).text();
    expect(sitemap).toContain("open-protocols.shafq.dev/llms-full.txt");
    expect(sitemap).toContain("open-protocols.shafq.dev/api/protocols/openapi-3.1");
    const wk = (await (await app.request("/.well-known/mcp.json")).json()) as { mcp: { url: string }; tools: { name: string }[] };
    expect(wk.mcp.url).toBe("https://open-protocols.shafq.dev/mcp");
    expect(wk.tools.map((t) => t.name)).toEqual(["search_protocols", "get_protocol_contract", "validate_compliance"]);
    const ac = await app.request("/.well-known/agent-capabilities");
    expect(ac.status).toBe(200);
    const contrib = await (await app.request("/contribute")).text();
    expect(contrib).toContain("Propose a new standard");
    expect(contrib).toContain("CONTRIBUTING.md");
    const home = await (await app.request("/")).text();
    expect(home).toContain("open-protocols.shafq.dev");
    expect(home).toContain("application/ld+json");
    expect(home).toContain("Step 1: search");
  });

  it("GET /api/protocols lists the full catalog and filters by intent/q/domain", async () => {
    const res = await app.request("/api/protocols");
    const body = (await res.json()) as { count: number };
    expect(body.count).toBeGreaterThanOrEqual(80);
    expect(body.count).toBe(loadProtocols().length);
    const byIntent = (await (await app.request("/api/protocols?intent=rest-api")).json()) as { protocols: { id: string }[] };
    expect(byIntent.protocols.map((p) => p.id)).toContain("openapi-3.1");
    const byQ = (await (await app.request("/api/protocols?q=auth")).json()) as { protocols: { id: string }[] };
    expect(byQ.protocols.map((p) => p.id)).toContain("oauth2.1-oidc");
    const byDomain = (await (await app.request("/api/protocols?domain=ai")).json()) as { protocols: { id: string }[] };
    expect(byDomain.protocols.map((p) => p.id)).toEqual(["mcp"]);
  });

  it("GET /api/protocols/openapi-3.1 returns its contract; unknown id 404s", async () => {
    const res = await app.request("/api/protocols/openapi-3.1");
    expect(res.status).toBe(200);
    const body = (await res.json()) as ReturnType<typeof contractFor>;
    expect(body.id).toBe("openapi-3.1");
    expect(body.must_rules.join(" ")).toContain("RFC 9457");
    expect(body.canonical_snippet).toContain("Hono");
    expect((await app.request("/api/protocols/nope")).status).toBe(404);
  });

  it("GET /api/protocols/json and /html return contracts with official spec URLs", async () => {
    for (const id of ["json", "html"]) {
      const res = await app.request(`/api/protocols/${id}`);
      expect(res.status).toBe(200);
      const body = (await res.json()) as ReturnType<typeof contractFor>;
      expect(body.id).toBe(id);
      expect(body.official_spec_url).toMatch(/^https:\/\//);
      expect(body.body).toContain("## Sources");
    }
    const json = (await (await app.request("/api/protocols/json")).json()) as ReturnType<typeof contractFor>;
    expect(json.official_spec_url).toContain("rfc8259");
    const html = (await (await app.request("/api/protocols/html")).json()) as ReturnType<typeof contractFor>;
    expect(html.official_spec_url).toContain("whatwg.org");
  });

  it("GET / serves searchable HTML with all protocols", async () => {
    const res = await app.request("/");
    const txt = await res.text();
    expect(res.status).toBe(200);
    for (const id of IDS) expect(txt).toContain(id);
    expect(txt).toContain("Search protocols");
  });

  it("GET /schemas/rfc9457.json serves the local schema", async () => {
    const res = await app.request("/schemas/rfc9457.json");
    expect(res.status).toBe(200);
    const body = (await res.json()) as { required: string[] };
    expect(body.required).toContain("status");
  });
});

describe("MCP tools (in-process client/server)", () => {
  it("search / get / validate work deterministically", async () => {
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
    const server = createMcpServer(loadProtocols());
    await server.connect(serverTransport);
    const client = new Client({ name: "test-client", version: "1.0.0" }, { capabilities: {} });
    await client.connect(clientTransport);

    const search = await callTool(client, "search_protocols", { query: "rest-api" });
    expect(search.text).toContain("openapi-3.1");

    const get = await callTool(client, "get_protocol_contract", { protocol_id: "rfc9457" });
    expect(get.text).toContain("RFC 9457");
    expect(get.text).toContain("MUST NOT");

    const ok = await callTool(client, "validate_compliance", {
      protocol_id: "rfc9457",
      payload_or_spec: JSON.stringify({ type: "about:blank", title: "Not Found", status: 404 }),
    });
    expect(JSON.parse(ok.text).valid).toBe(true);

    const bad = await callTool(client, "validate_compliance", {
      protocol_id: "rfc9457",
      payload_or_spec: JSON.stringify({ title: "x" }),
    });
    expect(JSON.parse(bad.text).valid).toBe(false);
    expect(bad.res.isError).toBe(true);

    await client.close();
    await server.close();
  });

  it("validateCompliance: OpenAPI pass/fail and grpc proto text checks", () => {
    const good = validateCompliance("openapi-3.1", JSON.stringify({ openapi: "3.1.0", info: { title: "T", version: "1" }, paths: { "/x": {} } }));
    expect(good.valid).toBe(true);
    expect(validateCompliance("openapi-3.1", JSON.stringify({ openapi: "3.0.0" })).valid).toBe(false);
    const proto = 'syntax = "proto3";\npackage example.v1;\nservice Greeter { rpc SayHello (Req) returns (Rep); }';
    expect(validateCompliance("grpc-proto3", proto).valid).toBe(true);
    expect(validateCompliance("grpc-proto3", "hello").valid).toBe(false);
    expect(validateCompliance("nope", "{}").valid).toBe(false);
  });
});
