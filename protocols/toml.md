---
id: "toml"
name: "TOML"
version: "TOML 1.1.0"
domain: "data"
status: "stable"
intents:
  - "configuration"
  - "config-files"
official_spec_url: "https://toml.io/en/v1.1.0"
schema_url: "https://toml.io/en/v1.1.0"
validator_cli: ""
must_rules:
  - "MUST write key-value pairs as bare key = value with the value in a valid TOML type."
  - "MUST define a table before assigning keys to it, and define a table header only once."
  - "MUST use RFC 3339 timestamps for datetime values."
  - "MUST use double quotes for basic strings and escape control characters inside them."
must_not_rules:
  - "MUST NOT define the same key or table more than once."
  - "MUST NOT mix array-of-tables entries with plain table entries for the same key."
  - "MUST NOT use single quotes for strings that need escape sequences."
  - "MUST NOT use a bare key containing characters outside A-Za-z0-9_- without quoting it."
---

# TOML TOML 1.1.0

Tom's Obvious Minimal Language, a configuration file format designed to be easy to read and unambiguous to parse. Use it for application configuration files such as Cargo and Python project files.

```ts
// Canonical TypeScript snippet: parse a TOML document.
import { parse } from "smol-toml";

const text = `
title = "Example"
[server]
host = "localhost"
port = 8080
`;

export const example = parse(text);
```

## Sources / Citations

- Official spec: https://toml.io/en/v1.1.0
- Maintainer / standards body: TOML community
- Version: TOML 1.1.0
