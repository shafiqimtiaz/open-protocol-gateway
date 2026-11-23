---
id: "openapi-3.1"
name: "OpenAPI Specification"
version: "3.1.0"
domain: "apis"
status: "stable"
intents:
  - "rest-api"
  - "http-service"
  - "webhook"
  - "api-documentation"
official_spec_url: "https://spec.openapis.org/oas/v3.1.0"
schema_url: "https://spec.openapis.org/oas/3.1/schema/2022-10-07"
validator_cli: "npx @stoplight/spectral-cli lint openapi.yaml"
must_rules:
  - "MUST define all HTTP endpoints in an OpenAPI 3.1.0 YAML/JSON document before writing route handlers."
  - "MUST use RFC 9457 Problem Details (application/problem+json) for all 4xx and 5xx error responses."
  - "MUST declare every request/response schema, query parameter, header, and status code in the document."
  - "MUST version the API and keep the document as the single source of truth for clients and code generation."
must_not_rules:
  - "MUST NOT invent custom JSON error envelopes like { success: false, error: '...' }."
  - "MUST NOT hardcode undocumented query parameters or headers."
  - "MUST NOT ship an endpoint that is not described in the OpenAPI document."
  - "MUST NOT use OpenAPI 2.0/Swagger syntax in a 3.1 document."
---

# OpenAPI Specification 3.1.0

The standard interface description for HTTP APIs. Write the contract first, generate clients and server stubs from it, and validate requests/responses against it.

```ts
import { Hono } from "hono";

// Canonical skeleton: every route below MUST exist in openapi.yaml first.
const app = new Hono();

app.get("/users/:id", (c) => {
  // Validate path/query params and response against the OpenAPI 3.1 document.
  return c.json({ id: c.req.param("id"), name: "Ada Lovelace" });
});

// Errors MUST use RFC 9457 Problem Details, never a custom envelope.
app.onError((err, c) =>
  c.json(
    { type: "https://example.com/problems/internal", title: "Internal Server Error", status: 500, detail: err.message },
    500,
    { "Content-Type": "application/problem+json" },
  ),
);

export default app;
```

## Sources / Citations

- Official spec: https://spec.openapis.org/oas/v3.1.0
- Maintainer / standards body: OpenAPI Initiative (Linux Foundation)
- Version: 3.1.0
