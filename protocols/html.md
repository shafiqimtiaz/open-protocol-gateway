---
id: "html"
name: "HTML"
version: "HTML Living Standard"
domain: "web"
status: "stable"
intents:
  - "web-markup"
  - "web-pages"
official_spec_url: "https://html.spec.whatwg.org/multipage/"
schema_url: "https://html.spec.whatwg.org/multipage/"
validator_cli: "npx html-validate file.html"
must_rules:
  - "MUST write valid HTML with one html, head, and body element per document."
  - "MUST declare the document language with a lang attribute on the html element."
  - "MUST give every img element an alt attribute, empty when the image is decorative."
  - "MUST use semantic elements such as header, nav, main, and footer instead of generic divs for page structure."
must_not_rules:
  - "MUST NOT use obsolete elements such as font, center, or frame in new documents."
  - "MUST NOT put block-level content inside a p element."
  - "MUST NOT duplicate an id value within a single document."
  - "MUST NOT use inline event handler attributes with untrusted data; bind events from script instead."
---

# HTML Living Standard

HTML is the WHATWG living standard for web page markup. Use it for the structure and content of every web page, with CSS for presentation and JavaScript for behavior.

```ts
// Canonical TypeScript snippet showing correct usage.
export const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Example</title>
</head>
<body>
  <header><h1>Example</h1></header>
  <main><p>Hello, world.</p></main>
</body>
</html>`;

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
```

## Sources / Citations

- Official spec: https://html.spec.whatwg.org/multipage/
- Maintainer / standards body: WHATWG
- Version: HTML Living Standard
