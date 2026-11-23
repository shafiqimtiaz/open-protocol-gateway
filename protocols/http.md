---
id: "http"
name: "HTTP"
version: "RFC 9110"
domain: "networking"
status: "stable"
intents:
  - "http"
  - "web-protocol"
  - "hypermedia"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc9110.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc9110.html"
validator_cli: ""
must_rules:
  - "MUST send a valid request line with method, target, and HTTP version, and include a Host header in every HTTP/1.1 request."
  - "MUST use correct method semantics: GET and HEAD are safe, PUT and DELETE are idempotent."
  - "MUST return a status code from the class that matches the outcome (2xx success, 4xx client error, 5xx server error)."
  - "MUST include a Content-Length header or chunked Transfer-Encoding so the receiver knows where a message body ends."
must_not_rules:
  - "MUST NOT use GET for requests that change server state."
  - "MUST NOT invent custom status codes outside the registered ranges."
  - "MUST NOT send a message body with a GET request and expect servers to process it."
  - "MUST NOT ignore Cache-Control directives when caching responses."
---

# HTTP RFC 9110

The Hypertext Transfer Protocol is the request/response protocol of the web. Use it for every browser, API, and service-to-service exchange over a network.

```ts
// A standards compliant HTTP client request: method, headers, and body.
export async function fetchUser(id: string): Promise<unknown> {
  const res = await fetch(`https://api.example.com/users/${encodeURIComponent(id)}`, {
    method: "GET",
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  }
  return res.json();
}

// State changes use POST, never GET.
export async function createUser(name: string): Promise<unknown> {
  const res = await fetch("https://api.example.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (res.status !== 201) {
    throw new Error(`HTTP ${res.status}: expected 201 Created`);
  }
  return res.json();
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc9110.html
- Maintainer / standards body: IETF
- Version: RFC 9110
