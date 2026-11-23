---
id: "open-font-format"
name: "Open Font Format"
version: "ISO/IEC 14496-22"
domain: "documents"
status: "stable"
intents:
  - "fonts"
  - "typography"
official_spec_url: "https://www.iso.org/standard/87621.html"
schema_url: "https://www.iso.org/standard/87621.html"
validator_cli: "ttx -l font.otf"
must_rules:
  - "MUST structure an Open Font Format font as a sfnt table directory with the required tables for its outline format."
  - "MUST include a cmap table mapping character codes to glyphs and a head table with font header data."
  - "MUST use TrueType outlines with a glyf table or CFF outlines with a CFF table, as ISO/IEC 14496-22 defines."
  - "MUST serve web fonts with the font/otf or font/ttf media type matching the font flavor."
must_not_rules:
  - "MUST NOT ship a font with a missing or corrupt cmap table; text cannot be rendered without character to glyph mapping."
  - "MUST NOT claim a file is an Open Font Format font when it uses a proprietary outline format."
  - "MUST NOT strip the name table entries that carry the font family and style names."
  - "MUST NOT embed a licensed font in a document or app without the license rights to do so."
---

# Open Font Format ISO/IEC 14496-22

The Open Font Format is the ISO standard for scalable font files, covering TrueType and CFF outlines. Use it for fonts in documents, apps, and on the web.

```ts
// Canonical TypeScript snippet showing correct usage.
export const openFont = {
  path: "Inter-Regular.otf",
  mimeType: "font/otf",
  format: "opentype",
  requiredTables: ["cmap", "head", "hhea", "hmtx", "maxp", "name", "OS/2", "post"],
} as const;

export function fontFaceCss(family: string, url: string): string {
  return `@font-face { font-family: "${family}"; src: url("${url}") format("opentype"); }`;
}
```

## Sources / Citations

- Official spec: https://www.iso.org/standard/87621.html
- Maintainer / standards body: ISO/IEC
- Version: ISO/IEC 14496-22
