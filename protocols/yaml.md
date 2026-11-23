---
id: "yaml"
name: "YAML"
version: "YAML 1.2.2"
domain: "data"
status: "stable"
intents:
  - "configuration"
  - "data-serialization"
official_spec_url: "https://yaml.org/spec/1.2.2/"
schema_url: "https://yaml.org/spec/1.2.2/"
validator_cli: "yamllint file.yaml"
must_rules:
  - "MUST use spaces, never tabs, for indentation."
  - "MUST keep indentation consistent so nested mappings and sequences parse as intended."
  - "MUST quote strings that could be read as another type, such as yes, on, or 1.0."
  - "MUST start a document with --- when a stream contains more than one document."
must_not_rules:
  - "MUST NOT use tabs for indentation; YAML forbids them."
  - "MUST NOT rely on unquoted yes, no, on, or off as booleans; YAML 1.2 only defines true and false."
  - "MUST NOT use duplicate mapping keys."
  - "MUST NOT use YAML anchors and aliases to create recursive structures."
---

# YAML YAML 1.2.2

YAML Ain't Markup Language, a human-friendly data serialization format. Use it for configuration files, CI definitions, and human-edited structured data.

```ts
// Canonical TypeScript snippet: parse a YAML document.
import { parse } from "yaml";

const text = `
name: Ada Lovelace
age: 36
tags:
  - mathematician
  - programmer
`;

export const example = parse(text);
```

## Sources / Citations

- Official spec: https://yaml.org/spec/1.2.2/
- Maintainer / standards body: YAML Language Development Team
- Version: YAML 1.2.2
