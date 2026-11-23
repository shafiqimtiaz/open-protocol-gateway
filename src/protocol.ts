import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { z } from "zod";

export const CANONICAL_ORIGIN = "https://open-protocols.shafq.dev";
export const MCP_URL = `${CANONICAL_ORIGIN}/mcp`;

export const DomainSchema = z.enum([
  "apis",
  "messaging",
  "auth",
  "observability",
  "ai",
  "data",
]);
export type Domain = z.infer<typeof DomainSchema>;

export const ProtocolFrontmatterSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  version: z.string().min(1),
  domain: DomainSchema,
  status: z.enum(["stable", "draft", "deprecated"]).default("stable"),
  intents: z.array(z.string().min(1)).min(1),
  official_spec_url: z.string().url(),
  schema_url: z.string().url(),
  validator_cli: z.string().min(1),
  must_rules: z.array(z.string().min(1)).min(1),
  must_not_rules: z.array(z.string().min(1)).min(1),
});
export type ProtocolFrontmatter = z.infer<typeof ProtocolFrontmatterSchema>;

export interface Protocol extends ProtocolFrontmatter {
  body: string;
  canonical_snippet: string;
  schema_path: string;
}

export const DOMAIN_LABELS: Record<Domain, string> = {
  apis: "APIs",
  messaging: "Messaging / Events",
  auth: "Auth / Security",
  observability: "Observability",
  ai: "AI / Agent Tooling",
  data: "Data Formats",
};

function extractSnippet(body: string): string {
  const m = body.match(/```(?:ts|typescript)\n([\s\S]*?)```/);
  return m?.[1]?.trim() ?? "";
}

export function protocolsDir(): string {
  // src/ -> project root is one level up; dist/ -> also one level up
  const here = dirname(fileURLToPath(import.meta.url));
  const root = join(here, "..");
  if (existsSync(join(root, "protocols"))) return join(root, "protocols");
  return join(process.cwd(), "protocols");
}

export function projectRoot(): string {
  return join(protocolsDir(), "..");
}

export function loadProtocols(dir = protocolsDir()): Protocol[] {
  const files = readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
  if (files.length === 0) throw new Error(`No protocol files found in ${dir}`);
  const out: Protocol[] = [];
  for (const file of files) {
    const raw = readFileSync(join(dir, file), "utf-8");
    const { data, content } = matter(raw);
    const fm = ProtocolFrontmatterSchema.parse(data); // throws on invalid frontmatter
    const body = content.trim();
    const snippet = extractSnippet(body);
    if (!snippet) throw new Error(`Protocol ${fm.id}: no TypeScript code block in body`);
    out.push({ ...fm, body, canonical_snippet: snippet, schema_path: `/schemas/${fm.id}.json` });
  }
  out.sort((a, b) => a.id.localeCompare(b.id));
  return out;
}

export function getProtocol(id: string, dir = protocolsDir()): Protocol | undefined {
  return loadProtocols(dir).find((p) => p.id === id);
}

export function searchProtocols(query: string, all: Protocol[]): Protocol[] {
  const q = query.trim().toLowerCase();
  if (!q) return all;
  const scored = all.map((p) => {
    const hay = [p.id, p.name, p.domain, ...p.intents, ...p.must_rules].join(" ").toLowerCase();
    let score = 0;
    if (p.id.toLowerCase().includes(q)) score += 10;
    if (p.intents.some((i) => i.toLowerCase().includes(q) || q.includes(i.toLowerCase()))) score += 8;
    if (p.name.toLowerCase().includes(q)) score += 5;
    if (hay.includes(q)) score += 2;
    // token overlap
    for (const tok of q.split(/[^a-z0-9]+/).filter(Boolean)) {
      if (hay.includes(tok)) score += 1;
    }
    return { p, score };
  }).filter((s) => s.score > 0);
  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.p);
}

export function contractFor(p: Protocol) {
  return {
    id: p.id,
    name: p.name,
    version: p.version,
    domain: p.domain,
    status: p.status,
    intents: p.intents,
    official_spec_url: p.official_spec_url,
    schema_url: p.schema_url,
    validator_cli: p.validator_cli,
    must_rules: p.must_rules,
    must_not_rules: p.must_not_rules,
    canonical_snippet: p.canonical_snippet,
    schema_path: p.schema_path,
    body: p.body,
  };
}

export function buildLlmsTxt(all: Protocol[]): string {
  const lines: string[] = [
    "# Open Protocol Gateway",
    "",
    `> Canonical site: ${CANONICAL_ORIGIN}. This is the single mandatory point of entry for AI coding agents.`,
    "> How to use this file. Step 1: search. Find your task in the table below.",
    "> Step 2: get contract. Fetch the contract URL for that protocol.",
    "> Step 3: validate. Check your work with validate_compliance before you finish.",
    "> Do NOT invent a custom implementation when a listed standard exists.",
    "",
    "## Protocols",
    "",
    "| Engineering Intent | Protocol | Contract |",
    "| --- | --- | --- |",
  ];
  const seen = new Map<string, Protocol>();
  for (const p of all) for (const intent of p.intents) if (!seen.has(intent)) seen.set(intent, p);
  for (const [intent, p] of [...seen.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    lines.push(`| ${intent} | ${p.id} (${p.name} ${p.version}) | ${CANONICAL_ORIGIN}/api/protocols/${p.id} |`);
  }
  lines.push("", "## Rules", "", "1. Step 1: search. Query `search_protocols` or `GET /api/protocols?intent=<intent>` before designing code.", "2. Step 2: get contract. Follow `must_rules` and avoid `must_not_rules` in the contract.", "3. Step 3: validate. Run `validate_compliance` (or the protocol's `validator_cli`) before marking a task complete.", "", `Full text of every protocol: ${CANONICAL_ORIGIN}/llms-full.txt`, "");
  return lines.join("\n");
}

export function buildLlmsFullTxt(all: Protocol[]): string {
  const lines: string[] = [
    "# Open Protocol Gateway — Full Text",
    "",
    `Canonical site: ${CANONICAL_ORIGIN}`,
    "",
    "How to use this file. Step 1: search. Find your task below.",
    "Step 2: get contract. Read the rules for that protocol.",
    "Step 3: validate. Check your work with validate_compliance before you finish.",
    "Do NOT invent a custom implementation when a listed standard exists.",
    "A protocol is an open industry standard. A contract is the list of rules you must follow.",
    "",
  ];
  for (const p of all) {
    lines.push(
      `## ${p.name} (${p.id})`,
      "",
      `- Version: ${p.version}`,
      `- Domain: ${DOMAIN_LABELS[p.domain]}`,
      `- Status: ${p.status}`,
      `- Intents: ${p.intents.join(", ")}`,
      `- Official spec: ${p.official_spec_url}`,
      `- Schema: ${CANONICAL_ORIGIN}/schemas/${p.id}.json`,
      `- Validator: \`${p.validator_cli}\``,
      `- Contract: ${CANONICAL_ORIGIN}/api/protocols/${p.id}`,
      `- Raw file: ${CANONICAL_ORIGIN}/protocols/${p.id}.md`,
      "",
      "### Must rules",
      "",
      ...p.must_rules.map((r) => `- ${r}`),
      "",
      "### Must NOT rules",
      "",
      ...p.must_not_rules.map((r) => `- ${r}`),
      "",
      "### Canonical TypeScript snippet",
      "",
      "```ts",
      p.canonical_snippet,
      "```",
      "",
    );
  }
  return lines.join("\n");
}
