---
id: "wcag"
name: "WCAG"
version: "WCAG 2.2"
domain: "web"
status: "stable"
intents:
  - "web-accessibility"
  - "accessibility"
official_spec_url: "https://www.w3.org/TR/WCAG22/"
schema_url: "https://www.w3.org/TR/WCAG22/"
validator_cli: "npx pa11y https://example.com"
must_rules:
  - "MUST meet WCAG 2.2 Level AA, including a text contrast ratio of at least 4.5:1 for normal text."
  - "MUST make every interactive element reachable and operable by keyboard alone."
  - "MUST give every form control an associated label."
  - "MUST provide text alternatives for non-text content so it can be presented in other forms."
must_not_rules:
  - "MUST NOT convey information by color alone; pair color with text, shape, or position."
  - "MUST NOT remove the visible focus indicator from interactive elements."
  - "MUST NOT set a timeout that users cannot extend when the task needs more time."
  - "MUST NOT use content that flashes more than three times per second."
---

# WCAG 2.2

The Web Content Accessibility Guidelines are the W3C standard for accessible web content. Use WCAG 2.2 to make pages usable by people with disabilities, including keyboard and screen reader users.

```ts
// Canonical TypeScript snippet showing correct usage.
export const accessibleButton = `<button type="button" aria-label="Close dialog">Close</button>`;

export function contrastRatioIsAA(ratio: number, isLargeText = false): boolean {
  return isLargeText ? ratio >= 3 : ratio >= 4.5;
}
```

## Sources / Citations

- Official spec: https://www.w3.org/TR/WCAG22/
- Maintainer / standards body: W3C
- Version: WCAG 2.2
