---
id: "css"
name: "CSS"
version: "CSS Snapshot 2024"
domain: "web"
status: "stable"
intents:
  - "web-styling"
  - "presentation"
official_spec_url: "https://www.w3.org/Style/CSS/specs.en.html"
schema_url: "https://www.w3.org/Style/CSS/specs.en.html"
validator_cli: ""
must_rules:
  - "MUST keep presentation in CSS and structure in HTML; do not encode layout in markup attributes."
  - "MUST use the CSS cascade and specificity rules as defined, and prefer custom properties for theme values."
  - "MUST provide a fallback for any property or value that is not supported in a target browser."
  - "MUST use relative units such as rem and percent for sizing that must adapt to user font settings and viewport size."
must_not_rules:
  - "MUST NOT use !important to override the cascade as a routine fix; fix specificity instead."
  - "MUST NOT rely on a vendor-prefixed property when the standard property is supported."
  - "MUST NOT hide content from sighted users with display none when it must remain available to assistive technology; use a visually hidden pattern instead."
  - "MUST NOT invent custom CSS properties outside the -- custom property syntax."
---

# CSS Snapshot 2024

CSS is the W3C language for styling web documents. Use it to control layout, color, typography, and responsive behavior on every page.

```ts
// Canonical TypeScript snippet showing correct usage.
export const stylesheet = `
:root {
  --color-text: #111111;
  --color-background: #ffffff;
  --space-base: 1rem;
}

body {
  color: var(--color-text);
  background: var(--color-background);
  margin: 0;
  font-size: 1rem;
  line-height: 1.5;
}
`;

export function cssCustomProperty(name: string, value: string): string {
  return `--${name}: ${value};`;
}
```

## Sources / Citations

- Official spec: https://www.w3.org/Style/CSS/specs.en.html
- Maintainer / standards body: W3C
- Version: CSS Snapshot 2024
