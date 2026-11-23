---
id: "opendocument"
name: "OpenDocument"
version: "ODF 1.4"
domain: "documents"
status: "stable"
intents:
  - "office-documents"
  - "documents"
official_spec_url: "https://docs.oasis-open.org/office/OpenDocument/v1.4/OpenDocument-v1.4-part1-introduction.html"
schema_url: "https://docs.oasis-open.org/office/OpenDocument/v1.4/OpenDocument-v1.4-part1-introduction.html"
validator_cli: "odfvalidator file.odt"
must_rules:
  - "MUST package an OpenDocument file as a ZIP archive containing a content.xml document and a META-INF/manifest.xml listing every file."
  - "MUST use the ODF 1.4 namespaces and element names defined by OASIS for text, spreadsheet, and presentation content."
  - "MUST store the mimetype file first in the ZIP, uncompressed, for ODF packages."
  - "MUST use the registered media types such as application/vnd.oasis.opendocument.text for .odt files."
must_not_rules:
  - "MUST NOT save a document as .odt when it uses only Microsoft Office XML namespaces; that is OOXML, not OpenDocument."
  - "MUST NOT reference a file in content.xml that is missing from META-INF/manifest.xml."
  - "MUST NOT invent custom XML elements in the office namespace; use foreign elements only with a declared namespace."
  - "MUST NOT ship an ODF file without validating it against the ODF 1.4 schemas."
---

# OpenDocument ODF 1.4

OpenDocument Format is the OASIS and ISO standard for office documents. Use it for interoperable text, spreadsheet, and presentation files that any office suite can open.

```ts
// Canonical TypeScript snippet showing correct usage.
export const odfDocument = {
  path: "report.odt",
  mimeType: "application/vnd.oasis.opendocument.text",
  packageFiles: ["mimetype", "content.xml", "styles.xml", "META-INF/manifest.xml"],
} as const;

export function odfMimeType(extension: string): string {
  const types: Record<string, string> = {
    odt: "application/vnd.oasis.opendocument.text",
    ods: "application/vnd.oasis.opendocument.spreadsheet",
    odp: "application/vnd.oasis.opendocument.presentation",
  };
  return types[extension] ?? "application/octet-stream";
}
```

## Sources / Citations

- Official spec: https://docs.oasis-open.org/office/OpenDocument/v1.4/OpenDocument-v1.4-part1-introduction.html
- Maintainer / standards body: OASIS / ISO/IEC
- Version: ODF 1.4
