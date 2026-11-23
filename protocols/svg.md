---
id: "svg"
name: "SVG"
version: "SVG 2"
domain: "documents"
status: "stable"
intents:
  - "vector-graphics"
  - "images"
official_spec_url: "https://www.w3.org/TR/SVG2/"
schema_url: "https://www.w3.org/TR/SVG2/"
validator_cli: ""
must_rules:
  - "MUST use the SVG namespace http://www.w3.org/2000/svg on the root svg element."
  - "MUST declare a viewBox when the graphic must scale to different sizes."
  - "MUST give every SVG used inline in HTML a role and a title or accessible name when it carries meaning."
  - "MUST use the image/svg+xml media type and the .svg extension for standalone SVG files."
must_not_rules:
  - "MUST NOT use SVG 1.1-only attributes that SVG 2 removed or replaced without checking current support."
  - "MUST NOT embed untrusted SVG as an image or inline markup without sanitizing it; SVG can contain scripts and external references."
  - "MUST NOT rely on fixed pixel width and height when the graphic must be responsive."
  - "MUST NOT invent custom element names in the SVG namespace."
---

# SVG 2

SVG is the W3C XML format for two-dimensional vector graphics. Use it for icons, logos, charts, and illustrations that must stay sharp at any size.

```ts
// Canonical TypeScript snippet showing correct usage.
export const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img" aria-label="Home">
  <title>Home</title>
  <path d="M3 11 12 3l9 8v10h-6v-6h-6v6H3z" />
</svg>`;

export function svgDataUri(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
```

## Sources / Citations

- Official spec: https://www.w3.org/TR/SVG2/
- Maintainer / standards body: W3C
- Version: SVG 2
