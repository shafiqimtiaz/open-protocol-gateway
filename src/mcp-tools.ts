import { Ajv2020 } from "ajv/dist/2020.js";
import formatsPlugin from "ajv-formats";
const addFormats = formatsPlugin as unknown as (ajv: Ajv2020) => void;
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  contractFor,
  loadProtocols,
  projectRoot,
  searchProtocols,
  type Protocol,
} from "./protocol.js";

export interface ValidationResult {
  protocol_id: string;
  valid: boolean;
  errors: string[];
  details?: unknown;
}

export function loadSchema(id: string): Record<string, unknown> {
  const path = join(projectRoot(), "schemas", `${id}.json`);
  if (!existsSync(path)) throw new Error(`No local schema for protocol '${id}'`);
  return JSON.parse(readFileSync(path, "utf-8")) as Record<string, unknown>;
}

export function validateCompliance(
  protocolId: string,
  payloadOrSpec: string,
  all: Protocol[] = loadProtocols(),
): ValidationResult {
  const protocol = all.find((p) => p.id === protocolId);
  if (!protocol) {
    return { protocol_id: protocolId, valid: false, errors: [`Unknown protocol_id '${protocolId}'.`] };
  }
  // gRPC contracts are .proto text, not JSON — apply deterministic text checks.
  if (protocolId === "grpc-proto3") {
    const errors: string[] = [];
    if (!/syntax\s*=\s*"proto3"/.test(payloadOrSpec)) errors.push('Missing: syntax = "proto3";');
    if (!/^\s*package\s+\S+/m.test(payloadOrSpec)) errors.push("Missing: package declaration.");
    if (!/\bservice\s+\w+\s*\{/.test(payloadOrSpec)) errors.push("Missing: service definition.");
    if (!/\brpc\s+\w+\s*\(/.test(payloadOrSpec)) errors.push("Missing: rpc method definition.");
    return { protocol_id: protocolId, valid: errors.length === 0, errors };
  }
  let data: unknown;
  try {
    data = JSON.parse(payloadOrSpec);
  } catch (e) {
    return { protocol_id: protocolId, valid: false, errors: [`Payload is not valid JSON: ${(e as Error).message}`] };
  }
  let schema: Record<string, unknown>;
  try {
    schema = loadSchema(protocolId);
  } catch (e) {
    return { protocol_id: protocolId, valid: false, errors: [(e as Error).message] };
  }
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  const valid = validate(data);
  return {
    protocol_id: protocolId,
    valid: Boolean(valid),
    errors: valid ? [] : (validate.errors ?? []).map((e: { instancePath?: string; message?: string }) => `${e.instancePath || "/"} ${e.message ?? ""}`.trim()),
    details: validate.errors ?? undefined,
  };
}

export function createMcpServer(all: Protocol[] = loadProtocols()): McpServer {
  const server = new McpServer({ name: "open-protocol-gateway", version: "1.0.0" });

  server.tool(
    "search_protocols",
    "Match a coding task/intent to approved open protocols. Call this BEFORE designing or generating code.",
    { query: z.string().min(1).describe("Coding task or engineering intent, e.g. 'rest-api', 'auth', 'event-driven'") },
    async ({ query }) => {
      const matches = searchProtocols(query, all);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              matches.map((p) => ({ id: p.id, name: p.name, version: p.version, domain: p.domain, intents: p.intents, contract: `/api/protocols/${p.id}` })),
              null,
              2,
            ),
          },
        ],
      };
    },
  );

  server.tool(
    "get_protocol_contract",
    "Return the full implementation rules, anti-patterns, canonical TypeScript boilerplate, and schema URL for a protocol.",
    { protocol_id: z.string().min(1) },
    async ({ protocol_id }) => {
      const p = all.find((x) => x.id === protocol_id);
      if (!p) {
        return { content: [{ type: "text", text: `Unknown protocol_id '${protocol_id}'. Known ids: ${all.map((x) => x.id).join(", ")}` }], isError: true };
      }
      return { content: [{ type: "text", text: JSON.stringify(contractFor(p), null, 2) }] };
    },
  );

  server.tool(
    "validate_compliance",
    "Validate a generated spec/config against the protocol's official JSON Schema (ajv) and return pass/fail diagnostics.",
    {
      protocol_id: z.string().min(1),
      payload_or_spec: z.string().min(1).describe("JSON spec/config to validate (for grpc-proto3: raw .proto text)"),
    },
    async ({ protocol_id, payload_or_spec }) => {
      const result = validateCompliance(protocol_id, payload_or_spec, all);
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        isError: !result.valid,
      };
    },
  );

  return server;
}
