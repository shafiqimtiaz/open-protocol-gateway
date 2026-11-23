---
id: "ecmascript"
name: "ECMAScript"
version: "ECMAScript 2027"
domain: "web"
status: "stable"
intents:
  - "javascript"
  - "programming-language"
official_spec_url: "https://tc39.es/ecma262/"
schema_url: "https://tc39.es/ecma262/"
validator_cli: "node --check file.js"
must_rules:
  - "MUST write JavaScript that conforms to the ECMAScript language specification for the targeted edition."
  - "MUST declare variables with let or const and avoid implicit globals."
  - "MUST use strict mode, or a module, so silent errors become explicit errors."
  - "MUST handle promise rejections; every promise chain must end with error handling."
must_not_rules:
  - "MUST NOT use eval or the Function constructor with untrusted input."
  - "MUST NOT rely on a proposal that has not reached the targeted ECMAScript edition."
  - "MUST NOT mutate shared objects across module boundaries without an explicit ownership rule."
  - "MUST NOT use with statements or other constructs removed from strict mode."
---

# ECMAScript 2027

ECMAScript is the standardized language behind JavaScript, defined by ECMA-262. Use it for all browser and server-side JavaScript, targeting the edition your runtimes support.

```ts
// Canonical TypeScript snippet showing correct usage.
export const greeting = (name: string): string => `Hello, ${name}!`;

export async function fetchJson(url: string): Promise<unknown> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}
```

## Sources / Citations

- Official spec: https://tc39.es/ecma262/
- Maintainer / standards body: Ecma TC39
- Version: ECMAScript 2027
