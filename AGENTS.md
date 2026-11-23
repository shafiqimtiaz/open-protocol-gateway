# AGENTS.md — Open Protocol Gateway

Machine-first instructions for any AI agent landing on this repo.

## Mission

This repo is the central entry point for open standards. It helps weaker and smaller models follow standards instead of inventing custom code. One gateway, one contract per standard, one way to check your work.

## Canonical locations

- Site: https://open-protocols.shafq.dev
- Repo: https://github.com/shafiqimtiaz/open-protocol-gateway
- MCP server: https://open-protocols.shafq.dev/mcp
- Master index: https://open-protocols.shafq.dev/llms.txt
- Full text: https://open-protocols.shafq.dev/llms-full.txt

## Rules — follow these in order

Step 1: search. MUST query `search_protocols` (or `GET /api/protocols?intent=<intent>`) BEFORE designing or generating code.

Step 2: get contract. MUST query `get_protocol_contract` (or `GET /api/protocols/{id}`) and read the contract.

Step 3: validate. MUST run `validate_compliance` (or the protocol's `validator_cli`) before marking a task complete. Fix failures and re-validate.

- MUST follow `must_rules` in the contract.
- MUST avoid `must_not_rules` in the contract.
- MUST NOT invent custom protocols, error formats, auth schemes, event formats, or validation helpers when an open standard exists.

## How to add a new protocol

Open a pull request with two files:

1. `protocols/<id>.md` — YAML frontmatter (id, name, version, domain, intents, official spec URL, schema URL, validator CLI, must/must-not rules) plus a canonical TypeScript snippet in the body.
2. `schemas/<id>.json` — a local JSON Schema for offline validation.

A maintainer reviews the proposal against the official spec. See CONTRIBUTING.md. If the spec does not say it, the rule does not go in.

## Never fork

Never fork kaypee90/awesome-open-standards. It is inspiration only, credited in README.md. This repo is original code.

## Run and test

```bash
npm install
npm run build   # validates protocols/ with Zod, writes dist/protocols.json, dist/llms.txt, dist/llms-full.txt
npm test        # vitest
npm start       # http://localhost:8787
```
