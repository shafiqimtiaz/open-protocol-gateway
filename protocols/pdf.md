---
id: "pdf"
name: "PDF"
version: "ISO 32000-2:2020 (PDF 2.0)"
domain: "documents"
status: "stable"
intents:
  - "documents"
  - "portable-documents"
official_spec_url: "https://www.iso.org/standard/75839.html"
schema_url: "https://www.iso.org/standard/75839.html"
validator_cli: "qpdf --check file.pdf"
must_rules:
  - "MUST structure a PDF 2.0 file with a header, body objects, a cross-reference table, and a trailer, as ISO 32000-2 defines."
  - "MUST embed every font used in the document, or restrict the document to the standard 14 fonts, so rendering does not depend on the reader."
  - "MUST declare the PDF version in the file header, such as %PDF-2.0 for PDF 2.0."
  - "MUST tag document structure for accessibility when the PDF is intended for tagged PDF or PDF/UA use."
must_not_rules:
  - "MUST NOT rely on a reader to guess missing fonts; unembedded non-standard fonts break portable rendering."
  - "MUST NOT write a PDF 1.7 feature such as an obsolete encryption handler and label the file PDF 2.0."
  - "MUST NOT corrupt the cross-reference table when editing a PDF; incremental updates must append, not rewrite in place."
  - "MUST NOT assume a PDF is valid because it opens in one reader; check it with a PDF validator."
---

# PDF ISO 32000-2:2020 (PDF 2.0)

PDF is the ISO standard portable document format. Use it when a document must look identical on every device, printer, and reader.

```ts
// Canonical TypeScript snippet showing correct usage.
export const pdfDocument = {
  path: "report.pdf",
  mimeType: "application/pdf",
  header: "%PDF-2.0",
  version: "2.0",
} as const;

export function isPdfMimeType(mimeType: string): boolean {
  return mimeType === "application/pdf";
}
```

## Sources / Citations

- Official spec: https://www.iso.org/standard/75839.html
- Maintainer / standards body: ISO
- Version: ISO 32000-2:2020 (PDF 2.0)
