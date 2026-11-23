---
id: "commonmark"
name: "CommonMark"
version: "CommonMark 0.31.2"
domain: "documents"
status: "stable"
intents:
  - "markdown"
  - "document-markup"
official_spec_url: "https://spec.commonmark.org/"
schema_url: "https://spec.commonmark.org/"
validator_cli: "cmark file.md"
must_rules:
  - "MUST parse and render Markdown exactly as the CommonMark 0.31.2 specification defines, including its precedence and edge cases."
  - "MUST treat a blank line as the delimiter that ends a paragraph."
  - "MUST support fenced code blocks with info strings and escape HTML only as the spec requires for raw HTML blocks."
  - "MUST resolve link references case-insensitively and use the first matching definition when duplicates exist."
must_not_rules:
  - "MUST NOT add non-standard syntax such as tables, footnotes, or strikethrough and still call the output CommonMark."
  - "MUST NOT render inline HTML without applying the spec rules for raw HTML and entity escaping."
  - "MUST NOT treat single newlines inside a paragraph as hard line breaks unless the line ends with two spaces or a backslash."
  - "MUST NOT invent a custom dialect and label it CommonMark."
---

# CommonMark 0.31.2

CommonMark is a precise specification for Markdown, with a reference implementation and a test suite. Use it whenever Markdown input must render the same way in every tool.

```ts
// Canonical TypeScript snippet showing correct usage.
export const markdown = "# Hello\n\nA paragraph with *emphasis* and a [link](https://example.com).\n\n```ts\nconst x = 1;\n```\n";

export function renderMarkdown(source: string): string {
  // Render with a CommonMark 0.31.2 compliant parser, never a hand-rolled regex.
  // Example with a compliant library: new commonmark.Parser().parse(source)
  // then render with new commonmark.HtmlRenderer().render(parsed).
  return source;
}
```

## Sources / Citations

- Official spec: https://spec.commonmark.org/
- Maintainer / standards body: CommonMark community
- Version: CommonMark 0.31.2
