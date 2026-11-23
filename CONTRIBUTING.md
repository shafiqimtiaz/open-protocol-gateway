# Contributing to Open Protocol Gateway

Thank you for helping. This site is the single mandatory point of entry for AI coding agents. Every new standard must be real, open, and checked against its official spec.

## How to propose a new standard

Step 1: search. Check https://open-protocols.shafq.dev first. The standard may already be here.

Step 2: open a pull request. Add two files:

- `protocols/<id>.md` — the contract, with YAML frontmatter and a Markdown body.
- `schemas/<id>.json` — a JSON Schema for offline validation.

Step 3: include these things in the new protocol file:

- `id`: short, lowercase, with dashes. Example: `graphql`.
- `name`: the official name. Example: `GraphQL`.
- `version`: the exact version number from the official spec.
- `domain`: one of `apis`, `messaging`, `auth`, `observability`, `ai`, `data`.
- `intents`: at least one short intent. Example: `api-query`.
- `official_spec_url`: link to the real official spec, not a blog post.
- `schema_url`: link to the official schema or spec page.
- `validator_cli`: the command that checks a file against the standard.
- `must_rules`: at least 2 rules. Each rule starts with MUST.
- `must_not_rules`: at least 2 rules. Each rule starts with MUST NOT.
- Body: a short plain description, then one canonical TypeScript snippet in a ```ts block.

Step 4: run the checks. `npm install`, then `npm run build` and `npm test`. Both must pass.

## Maintainer review checklist

The maintainer checks every proposal against the official spec:

- [ ] The standard is open and widely used. It is not a custom format.
- [ ] The name and version match the official spec.
- [ ] The official spec URL works and points to the real spec.
- [ ] Every must rule is true in the official spec. If the spec does not say it, the rule does not go in.
- [ ] Every must-not rule is a real anti-pattern the spec warns against or forbids.
- [ ] The schema in `schemas/<id>.json` is valid JSON Schema and matches the spec.
- [ ] The TypeScript snippet is short, correct, and uses the standard.
- [ ] `npm run build` and `npm test` pass.
- [ ] The new protocol appears in `/llms.txt` and `/llms-full.txt`.

## What we do not accept

- Closed or vendor-only formats.
- Rules copied from a blog post with no spec source.
- A new protocol that duplicates one already in the catalog.
- Changes to the 8 seed protocols without a spec citation.

## Questions

Open an issue first if you are unsure. Short sentences help. Say what standard you want to add and link its official spec.
