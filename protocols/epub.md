---
id: "epub"
name: "EPUB"
version: "EPUB 3.3"
domain: "documents"
status: "stable"
intents:
  - "ebooks"
  - "digital-publications"
official_spec_url: "https://www.w3.org/TR/epub-33/"
schema_url: "https://www.w3.org/TR/epub-33/"
validator_cli: "epubcheck book.epub"
must_rules:
  - "MUST package an EPUB 3.3 publication as a ZIP with the mimetype file first and stored uncompressed."
  - "MUST include a package document listing every publication resource in the manifest with correct media types."
  - "MUST provide a navigation document with a table of contents for the publication."
  - "MUST mark each content document with its language and use valid XHTML or SVG for publication content."
must_not_rules:
  - "MUST NOT ship an EPUB without validating it with EPUBCheck first."
  - "MUST NOT reference resources in content documents that are missing from the package manifest."
  - "MUST NOT use EPUB 2-only constructs such as NCX as the sole navigation in an EPUB 3 publication."
  - "MUST NOT embed DRM or a custom encryption scheme and still claim the file is a standard EPUB."
---

# EPUB 3.3

EPUB is the open standard format for ebooks and digital publications. Use it to publish reflowable books that work across reading systems.

```ts
// Canonical TypeScript snippet showing correct usage.
export const epubPackage = {
  container: "META-INF/container.xml",
  packageDocument: "OEBPS/content.opf",
  navigationDocument: "OEBPS/nav.xhtml",
  mimetype: "application/epub+zip",
} as const;

export function epubFileName(title: string): string {
  return `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.epub`;
}
```

## Sources / Citations

- Official spec: https://www.w3.org/TR/epub-33/
- Maintainer / standards body: W3C
- Version: EPUB 3.3
