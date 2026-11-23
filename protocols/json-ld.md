---
id: "json-ld"
name: "JSON-LD"
version: "JSON-LD 1.1"
domain: "data"
status: "stable"
intents:
  - "linked-data"
  - "semantic-web"
  - "json-data"
official_spec_url: "https://www.w3.org/TR/json-ld11/"
schema_url: "https://www.w3.org/TR/json-ld11/"
validator_cli: "npx jsonld-cli expand file.jsonld"
must_rules:
  - "MUST include an @context that maps terms to IRIs so the document is interpretable as Linked Data."
  - "MUST use IRIs for @id values and for values of properties that identify things."
  - "MUST use @type to declare the type of a node when its type matters to consumers."
  - "MUST keep the @context resolvable or embedded so processors can expand the document without network access when needed."
must_not_rules:
  - "MUST NOT use terms in a JSON-LD document that are not defined in its @context."
  - "MUST NOT use relative IRIs without a base IRI to resolve them against."
  - "MUST NOT treat @context as optional; a plain JSON object without one is not JSON-LD."
  - "MUST NOT mix JSON-LD keywords with application fields that collide with them, such as a plain @id string that is not an IRI."
---

# JSON-LD JSON-LD 1.1

JSON for Linking Data, a JSON-based format for Linked Data that adds a @context to give JSON terms global meaning. Use it for semantic web data, schema.org markup, and knowledge graphs.

```ts
// Canonical TypeScript snippet: build a valid JSON-LD document.
export const example = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://example.com/people/ada",
  name: "Ada Lovelace",
  jobTitle: "Mathematician",
};
```

## Sources / Citations

- Official spec: https://www.w3.org/TR/json-ld11/
- Maintainer / standards body: W3C
- Version: JSON-LD 1.1
