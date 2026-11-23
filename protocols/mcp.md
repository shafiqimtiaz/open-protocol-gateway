---
id: "mcp"
name: "Model Context Protocol (MCP)"
version: "2025-06-18"
domain: "ai"
status: "stable"
intents:
  - "ai-agent-tooling"
  - "agent-tools"
  - "llm-integration"
  - "context-integration"
official_spec_url: "https://modelcontextprotocol.io/specification/2025-06-18"
schema_url: "https://modelcontextprotocol.io/specification/2025-06-18/schema"
validator_cli: "npx @modelcontextprotocol/inspector"
must_rules:
  - "MUST expose tools, resources, and prompts over JSON-RPC 2.0 with the MCP lifecycle (initialize, notifications/initialized, then requests)."
  - "MUST use Streamable HTTP transport for remote servers and declare every tool with a JSON Schema inputSchema."
  - "MUST return structured, deterministic tool results and include isError: true on tool failures instead of throwing transport errors."
  - "MUST version the protocol (protocolVersion) and negotiate it during initialize."
must_not_rules:
  - "MUST NOT invent a custom JSON-RPC envelope or ad-hoc tool-calling format when MCP exists."
  - "MUST NOT accept unauthenticated tool calls on a remote MCP server; require auth per the MCP authorization spec."
  - "MUST NOT return free-form text where a structured result is declared."
  - "MUST NOT expose destructive tools without explicit confirmation or scoping."
---

# Model Context Protocol (MCP)

The open standard for connecting AI agents to tools, data, and context — one protocol for tools, resources, and prompts.

```ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

// Canonical skeleton: a tool is a name, description, Zod input schema, handler.
const server = new McpServer({ name: "example-server", version: "1.0.0" });

server.tool(
  "greet",
  "Greet a user by name",
  { name: z.string().min(1) },
  async ({ name }) => ({
    content: [{ type: "text", text: `Hello, ${name}!` }],
  }),
);

// Serve over Streamable HTTP transport; negotiate protocolVersion in initialize.
export default server;
```

## Sources / Citations

- Official spec: https://modelcontextprotocol.io/specification/2025-06-18
- Maintainer / standards body: Agentic AI Foundation (Linux Foundation)
- Version: 2025-06-18
