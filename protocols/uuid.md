---
id: "uuid"
name: "UUID"
version: "RFC 9562"
domain: "data"
status: "stable"
intents:
  - "identifiers"
  - "unique-ids"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc9562.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc9562.html"
validator_cli: ""
must_rules:
  - "MUST write UUIDs in the 8-4-4-4-12 lowercase hexadecimal form, for example 550e8400-e29b-41d4-a716-446655440000."
  - "MUST set the version nibble to the UUID version in use, such as 4 for random UUIDs or 7 for time-ordered UUIDs."
  - "MUST set the variant bits to the RFC 9562 variant (10xx) in the first nibble of the clock_seq_hi_and_reserved field."
  - "MUST generate version 4 UUIDs from a cryptographically secure random source."
must_not_rules:
  - "MUST NOT use the nil UUID 00000000-0000-0000-0000-000000000000 as a real identifier."
  - "MUST NOT reuse a UUID for a different resource."
  - "MUST NOT treat UUIDs as secret or unguessable unless they are version 4 with full entropy."
  - "MUST NOT use uppercase hex or omit hyphens in the canonical text form."
---

# UUID RFC 9562

Universally Unique Identifiers, 128-bit values for identifying information without central coordination. Use them as primary keys and resource identifiers where global uniqueness is required.

```ts
// Canonical TypeScript snippet: generate and validate a UUID.
import { randomUUID } from "node:crypto";

export const example: string = randomUUID();

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(value);
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc9562.html
- Maintainer / standards body: IETF
- Version: RFC 9562
