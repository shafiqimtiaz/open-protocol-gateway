---
id: "atom"
name: "Atom Syndication Format"
version: "RFC 4287"
domain: "data"
status: "stable"
intents:
  - "web-feed"
  - "syndication"
  - "xml-feed"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc4287.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc4287.html"
validator_cli: ""
must_rules:
  - "MUST serve Atom feeds with the media type application/atom+xml."
  - "MUST include a feed-level id, title, and updated element in every feed."
  - "MUST give every entry a globally unique, permanent id and an updated timestamp."
  - "MUST use RFC 3339 timestamps for all updated and published elements."
must_not_rules:
  - "MUST NOT reuse an entry id for different content or change it after publication."
  - "MUST NOT omit the updated element from a feed or an entry."
  - "MUST NOT use non-RFC 3339 date formats in Atom timestamps."
  - "MUST NOT put unescaped HTML or invalid XML inside Atom text constructs."
---

# Atom Syndication Format RFC 4287

An XML format for web feeds that lets readers and aggregators subscribe to updates. Use it when publishing a feed of entries such as blog posts or news items.

```ts
// Canonical TypeScript snippet: build a minimal valid Atom feed document.
export const example = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Example Feed</title>
  <link href="https://example.com/"/>
  <updated>2026-11-23T00:00:00Z</updated>
  <id>urn:uuid:60a76c80-d399-11d9-b93c-0003939e0af6</id>
  <entry>
    <title>Atom-Powered Robots Run Amok</title>
    <link href="https://example.com/2003/12/13/atom03"/>
    <id>urn:uuid:1225c695-cfb8-4ebb-aaaa-80da344efa6a</id>
    <updated>2026-11-23T00:00:00Z</updated>
    <summary>Some text.</summary>
  </entry>
</feed>`;
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc4287.html
- Maintainer / standards body: IETF
- Version: RFC 4287
