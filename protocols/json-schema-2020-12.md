---
id: "json-schema-2020-12"
name: "JSON Schema (Draft 2020-12)"
version: "2020-12"
domain: "data"
status: "stable"
intents:
  - "data-validation"
  - "config-validation"
  - "schema"
  - "api-contract"
official_spec_url: "https://json-schema.org/draft/2020-12"
schema_url: "https://json-schema.org/draft/2020-12/schema"
validator_cli: "npx ajv validate -s schema.json -d data.json"
must_rules:
  - "MUST declare data and configuration contracts as JSON Schema Draft 2020-12 with $schema, $id, type, and required."
  - "MUST validate all untrusted input against its schema before use, and fail closed on validation errors."
  - "MUST use $ref and $defs to reuse definitions instead of duplicating schemas."
  - "MUST version schemas and treat breaking changes as a new schema version."
must_not_rules:
  - "MUST NOT hand-roll ad-hoc validation (if/typeof chains) when a JSON Schema exists."
  - "MUST NOT accept additionalProperties silently for strict contracts; set additionalProperties: false where the shape is closed."
  - "MUST NOT validate with a different draft than the one declared in $schema."
  - "MUST NOT trust client-supplied data that has not passed schema validation."
---

# JSON Schema (Draft 2020-12)

The standard for declaring the shape of JSON data — configs, payloads, API bodies — and validating it deterministically.

```ts
import Ajv from "ajv";

// Canonical skeleton: compile once, validate every untrusted payload, fail closed.
const ajv = new Ajv({ allErrors: true, strict: true });

const userSchema = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: "https://example.com/schemas/user.json",
  type: "object",
  properties: {
    name: { type: "string", minLength: 1 },
    email: { type: "string", format: "email" },
  },
  required: ["name", "email"],
  additionalProperties: false,
} as const;

const validateUser = ajv.compile(userSchema);

export function parseUser(input: unknown) {
  if (!validateUser(input)) {
    throw new Error(`Invalid user: ${ajv.errorsText(validateUser.errors)}`);
  }
  return input; // now typed and validated
}
```

## Sources / Citations

- Official spec: https://json-schema.org/draft/2020-12
- Maintainer / standards body: JSON Schema Org (OpenJS Foundation)
- Version: 2020-12
