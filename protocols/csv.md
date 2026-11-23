---
id: "csv"
name: "CSV"
version: "RFC 4180"
domain: "data"
status: "stable"
intents:
  - "tabular-data"
  - "spreadsheet-data"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc4180.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc4180.html"
validator_cli: ""
must_rules:
  - "MUST separate records with CRLF line breaks and fields with commas."
  - "MUST enclose a field in double quotes when it contains a comma, double quote, or line break."
  - "MUST escape an embedded double quote by doubling it inside a quoted field."
  - "MUST keep the same number of fields in every record when a header row is present."
must_not_rules:
  - "MUST NOT use a delimiter other than a comma without documenting it as a CSV variant."
  - "MUST NOT leave a quoted field unterminated."
  - "MUST NOT assume a header row exists; state whether the first record is a header."
  - "MUST NOT strip or re-encode embedded line breaks inside quoted fields."
---

# CSV RFC 4180

Comma-Separated Values, a plain-text format for tabular data. Use it for simple spreadsheet-like data exchange where a header row and comma-delimited fields are enough.

```ts
// Canonical TypeScript snippet: build and parse an RFC 4180 CSV document.
export const example = [
  "name,age,city",
  "Ada Lovelace,36,London",
  '"Grace ""Amazing"" Hopper",85,"New York, NY"',
].join("\r\n");

export function parseCsv(text: string): string[][] {
  return text.split("\r\n").map((line) => line.split(","));
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc4180.html
- Maintainer / standards body: IETF
- Version: RFC 4180
