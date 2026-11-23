---
id: "utf-8"
name: "UTF-8"
version: "RFC 3629"
domain: "data"
status: "stable"
intents:
  - "text-encoding"
  - "unicode-encoding"
  - "string-encoding"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc3629.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc3629.html"
validator_cli: ""
must_rules:
  - "MUST encode ASCII characters as a single byte identical to their ASCII value."
  - "MUST encode a code point in the shortest UTF-8 sequence that can hold it."
  - "MUST use a leading byte and continuation bytes in the 10xxxxxx range for multi-byte sequences."
  - "MUST reject overlong encodings, unpaired surrogates, and code points above U+10FFFF as invalid UTF-8."
must_not_rules:
  - "MUST NOT encode UTF-16 surrogate halves (U+D800 to U+DFFF) in UTF-8."
  - "MUST NOT emit a byte order mark as part of UTF-8 text unless the consumer explicitly expects one."
  - "MUST NOT treat a byte string as UTF-8 text without validating the sequence boundaries."
  - "MUST NOT use five- or six-byte UTF-8 sequences; they were removed from the encoding."
---

# UTF-8 RFC 3629

The variable-length Unicode encoding that is the default text encoding of the web. Use it for all text interchange, files, and wire formats unless a different encoding is explicitly required.

```ts
// Canonical TypeScript snippet: encode and decode UTF-8 text.
const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });

export const encoded: Uint8Array = encoder.encode("Caf\u00e9 \u{1F600}");
export const example: string = decoder.decode(encoded);
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc3629.html
- Maintainer / standards body: IETF
- Version: RFC 3629
