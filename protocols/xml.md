---
id: "xml"
name: "XML"
version: "XML 1.0 (5th ed.)"
domain: "data"
status: "stable"
intents:
  - "structured-data"
  - "markup-data"
official_spec_url: "https://www.w3.org/TR/xml/"
schema_url: "https://www.w3.org/TR/xml/"
validator_cli: "xmllint --noout file.xml"
must_rules:
  - "MUST produce well-formed XML: exactly one root element, matched start and end tags, and quoted attribute values."
  - "MUST declare the XML version and encoding, for example <?xml version=\"1.0\" encoding=\"UTF-8\"?>."
  - "MUST escape <, >, and & in character data or wrap the content in CDATA."
  - "MUST declare a namespace with xmlns before using a prefixed element or attribute name."
must_not_rules:
  - "MUST NOT overlap element tags; nesting must be strictly hierarchical."
  - "MUST NOT use duplicate attribute names on a single element."
  - "MUST NOT include raw control characters other than tab, newline, and carriage return in XML content."
  - "MUST NOT rely on attribute order or on whitespace for meaning."
---

# XML XML 1.0 (5th ed.)

Extensible Markup Language, a text format for structured documents and data. Use it for document markup, configuration, and feeds such as Atom and RSS.

```ts
// Canonical TypeScript snippet: build a well-formed XML document string.
export const example = `<?xml version="1.0" encoding="UTF-8"?>
<greeting>
  <name>Ada Lovelace</name>
  <message>Hello &amp; welcome</message>
</greeting>`;
```

## Sources / Citations

- Official spec: https://www.w3.org/TR/xml/
- Maintainer / standards body: W3C
- Version: XML 1.0 (5th ed.)
