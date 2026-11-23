---
id: "vcard"
name: "vCard"
version: "RFC 6350"
domain: "data"
status: "stable"
intents:
  - "contacts"
  - "contact-data"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc6350.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc6350.html"
validator_cli: ""
must_rules:
  - "MUST start every vCard with BEGIN:VCARD and end it with END:VCARD."
  - "MUST include VERSION:4.0 and at least one FN property with the formatted name."
  - "MUST escape commas, semicolons, and backslashes in property values with a backslash."
  - "MUST fold lines longer than 75 octets by inserting a CRLF followed by a single space."
must_not_rules:
  - "MUST NOT use vCard 3.0 property syntax in a 4.0 card without checking compatibility."
  - "MUST NOT omit FN; it is the one required property besides VERSION."
  - "MUST NOT use bare line breaks other than CRLF in vCard content lines."
  - "MUST NOT put unescaped newlines inside a single property value."
---

# vCard RFC 6350

A text format for electronic business cards and contact information. Use it to exchange contacts between address books, email clients, and phones.

```ts
// Canonical TypeScript snippet: build a minimal valid vCard.
export const example = [
  "BEGIN:VCARD",
  "VERSION:4.0",
  "FN:Ada Lovelace",
  "N:Lovelace;Ada;;;",
  "EMAIL:ada@example.com",
  "END:VCARD",
].join("\r\n");
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc6350.html
- Maintainer / standards body: IETF
- Version: RFC 6350
