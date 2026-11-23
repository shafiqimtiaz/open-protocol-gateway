---
id: "unicode"
name: "Unicode"
version: "18.0.0"
domain: "data"
status: "stable"
intents:
  - "text-encoding"
  - "internationalization"
official_spec_url: "https://www.unicode.org/standard/standard.html"
schema_url: "https://www.unicode.org/standard/standard.html"
validator_cli: ""
must_rules:
  - "MUST treat text as a sequence of Unicode code points and encode it in UTF-8 for interchange."
  - "MUST normalize text to a defined normalization form (NFC or NFD) before comparing or storing identifiers."
  - "MUST handle characters outside the Basic Multilingual Plane as surrogate pairs in UTF-16 and as four-byte sequences in UTF-8."
  - "MUST use the Unicode Character Database properties for casing, segmentation, and script detection."
must_not_rules:
  - "MUST NOT assume one code point equals one user-perceived character; grapheme clusters can contain several code points."
  - "MUST NOT truncate a string in the middle of a multi-byte sequence or a surrogate pair."
  - "MUST NOT compare Unicode strings byte-for-byte without normalizing them first."
  - "MUST NOT use unassigned code points in interchange."
---

# Unicode 18.0.0

The universal character encoding standard for the interchange, processing, and display of written text in all languages. Use it as the basis for all text handling, encoding, and internationalization.

```ts
// Canonical TypeScript snippet: normalize and count Unicode text correctly.
export const example = "Caf\u00e9".normalize("NFC");

export function graphemeCount(text: string): number {
  return [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text)].length;
}
```

## Sources / Citations

- Official spec: https://www.unicode.org/standard/standard.html
- Maintainer / standards body: Unicode Consortium
- Version: 18.0.0
