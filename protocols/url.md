---
id: "url"
name: "URL"
version: "URL Living Standard"
domain: "networking"
status: "stable"
intents:
  - "urls"
  - "web-addresses"
official_spec_url: "https://url.spec.whatwg.org/"
schema_url: "https://url.spec.whatwg.org/"
validator_cli: ""
must_rules:
  - "MUST parse URLs with the WHATWG URL parser semantics, including special schemes (http, https, ws, wss, ftp, file)."
  - "MUST percent-encode non-URL code points in paths and queries per the standard."
  - "MUST resolve relative URLs against a base URL using the standard algorithm."
  - "MUST serialize URLs with the standard serializer so output is stable and interoperable."
must_not_rules:
  - "MUST NOT use RFC 3986 parsing where the WHATWG URL Standard applies (browsers and the web platform)."
  - "MUST NOT hand-roll URL parsing with regexes."
  - "MUST NOT embed credentials in URLs shared with third parties."
  - "MUST NOT trust a URL string that has not been parsed and validated."
---

# URL URL Living Standard

The WHATWG URL Standard defines how URLs are parsed, resolved, and serialized on the web platform. Use it for every URL handled in browsers, Node.js, and web services.

```ts
// Parse with the WHATWG URL parser and resolve relatives against a base.
export function resolveLink(base: string, relative: string): string {
  return new URL(relative, base).toString();
}

export function safeRedirect(target: string, allowedHosts: string[]): string | null {
  let parsed: URL;
  try {
    parsed = new URL(target);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" || !allowedHosts.includes(parsed.hostname)) {
    return null;
  }
  return parsed.toString();
}
```

## Sources / Citations

- Official spec: https://url.spec.whatwg.org/
- Maintainer / standards body: WHATWG
- Version: URL Living Standard
