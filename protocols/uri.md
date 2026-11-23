---
id: "uri"
name: "URI"
version: "RFC 3986"
domain: "networking"
status: "stable"
intents:
  - "resource-identifiers"
  - "urls"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc3986.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc3986.html"
validator_cli: ""
must_rules:
  - "MUST parse URIs into scheme, authority, path, query, and fragment components per the RFC 3986 grammar."
  - "MUST percent-encode characters outside the allowed set for each component."
  - "MUST normalize the scheme and host to lowercase and resolve dot segments in paths."
  - "MUST treat the fragment as client-side only; never send it to the server."
must_not_rules:
  - "MUST NOT build URIs by naive string concatenation without encoding user input."
  - "MUST NOT treat URIs as case-insensitive except for scheme and host."
  - "MUST NOT include credentials in the userinfo part of a URI in logs or shared links."
  - "MUST NOT confuse a URI with a URL; a URI may be a URN with no location."
---

# URI RFC 3986

The Uniform Resource Identifier standard defines the generic syntax for identifying resources. Use it whenever you parse, build, or compare identifiers such as URLs and URNs.

```ts
// Parse with the platform parser and encode each component, never concatenate raw input.
export function buildUserUri(base: string, username: string): string {
  const uri = new URL(base);
  uri.pathname = `/users/${encodeURIComponent(username)}`;
  return uri.toString();
}

export function parseUri(value: string): { scheme: string; host: string; path: string; query: string } {
  const parsed = new URL(value);
  return {
    scheme: parsed.protocol.replace(":", "").toLowerCase(),
    host: parsed.hostname.toLowerCase(),
    path: parsed.pathname,
    query: parsed.search,
  };
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc3986.html
- Maintainer / standards body: IETF
- Version: RFC 3986
