---
id: "json"
name: "JSON"
version: "RFC 8259"
domain: "data"
status: "stable"
intents:
  - "json-data"
  - "data-interchange"
  - "configuration"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc8259.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc8259.html"
validator_cli: "jq -e . file.json"
must_rules:
  - "MUST encode JSON text in UTF-8."
  - "MUST quote all object member names with double quotes."
  - "MUST use only the six JSON value types: object, array, string, number, true, false, and null."
  - "MUST escape control characters inside strings and use double quotes for strings."
must_not_rules:
  - "MUST NOT include comments, trailing commas, or single-quoted strings in JSON text."
  - "MUST NOT duplicate member names within a single JSON object."
  - "MUST NOT use NaN, Infinity, or -Infinity; they are not valid JSON values."
  - "MUST NOT rely on object member ordering for meaning."
---

# JSON RFC 8259

JavaScript Object Notation, a lightweight text format for structured data interchange. Use it as the default wire and configuration format unless a binary or schema-driven format is required.

```ts
// Canonical TypeScript snippet: parse and stringify JSON safely.
export const example = JSON.stringify({ name: "Ada", age: 36, active: true });

export function parseJson<T>(text: string): T {
  return JSON.parse(text) as T;
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc8259.html
- Maintainer / standards body: IETF / Ecma (ECMA-404)
- Version: RFC 8259
