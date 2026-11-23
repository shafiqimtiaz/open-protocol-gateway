---
id: "json-rpc"
name: "JSON-RPC"
version: "2.0"
domain: "apis"
status: "stable"
intents:
  - "rpc"
  - "json-rpc"
official_spec_url: "https://www.jsonrpc.org/specification"
schema_url: "https://www.jsonrpc.org/specification"
validator_cli: ""
must_rules:
  - "MUST set jsonrpc to \"2.0\" on every request, response, and notification."
  - "MUST include a method name string and a params value (array or object) on every request object."
  - "MUST echo the request id in the matching response, and use null for the id on parse errors."
  - "MUST return an error object with a numeric code and message for failures, using the reserved codes -32700 to -32603 for protocol errors."
must_not_rules:
  - "MUST NOT send a response to a notification (a request with no id)."
  - "MUST NOT use a method name that starts with \"rpc\"; method names beginning with \"rpc\" are reserved."
  - "MUST NOT mix positional and named parameters in a single params value."
  - "MUST NOT return both a result and an error member in the same response object."
---

# JSON-RPC 2.0

A lightweight remote procedure call protocol encoded in JSON. A client sends a method name with parameters and gets back a result or an error, over any transport. Use it for simple request/response APIs where a full REST or GraphQL contract is overkill.

```ts
// Canonical JSON-RPC 2.0 request, success response, and notification.
export const request = {
  jsonrpc: "2.0",
  method: "subtract",
  params: [42, 23],
  id: 1,
};

export const response = {
  jsonrpc: "2.0",
  result: 19,
  id: 1,
};

// A notification has no id, so the server MUST NOT reply to it.
export const notification = {
  jsonrpc: "2.0",
  method: "update",
  params: [1, 2, 3, 4, 5],
};

export const errorResponse = {
  jsonrpc: "2.0",
  error: { code: -32601, message: "Method not found" },
  id: 1,
};
```

## Sources / Citations

- Official spec: https://www.jsonrpc.org/specification
- Maintainer / standards body: JSON-RPC Working Group
- Version: 2.0
