---
id: "cbor"
name: "CBOR"
version: "RFC 8949"
domain: "data"
status: "stable"
intents:
  - "binary-serialization"
  - "data-encoding"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc8949.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc8949.html"
validator_cli: ""
must_rules:
  - "MUST encode data using the CBOR data model of major types 0 to 7 defined in RFC 8949."
  - "MUST use deterministic encoding (preferred serialization) when byte-for-byte reproducibility matters, such as for signatures."
  - "MUST encode map keys in canonical order (shortest first, then lexicographic) in deterministic encoding."
  - "MUST use the smallest integer representation that fits the value."
must_not_rules:
  - "MUST NOT use indefinite-length items when deterministic encoding is required."
  - "MUST NOT duplicate map keys in a single CBOR map."
  - "MUST NOT use the reserved simple values 24 to 31 or unassigned major type values."
  - "MUST NOT assume CBOR bytes are self-describing JSON; always decode with a CBOR decoder."
---

# CBOR RFC 8949

Concise Binary Object Representation, a compact binary data format based on the JSON data model. Use it when JSON is too large or too slow, such as in constrained devices, COSE, or WebAuthn.

```ts
// Canonical TypeScript snippet: encode and decode CBOR with the cbor-x library.
import { encode, decode } from "cbor-x";

const payload = { name: "Ada", age: 36, active: true };
export const encoded: Uint8Array = encode(payload);
export const decoded = decode(encoded);
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc8949.html
- Maintainer / standards body: IETF
- Version: RFC 8949
