---
id: "pam"
name: "PAM (Portable AI Memory)"
version: "1.0"
domain: "data"
status: "draft"
intents:
  - "ai-memory"
  - "agent-memory"
  - "portable-memory"
official_spec_url: "https://portable-ai-memory.org/"
schema_url: "https://portable-ai-memory.org/"
validator_cli: ""
must_rules:
  - "MUST include schema set to portable-ai-memory and schema_version set to 1.0 in every PAM file."
  - "MUST give every memory an id, a type, and content."
  - "MUST include a content_hash for each memory so integrity can be verified on import."
  - "MUST record provenance, including the source platform, for every memory."
must_not_rules:
  - "MUST NOT store AI memories in a proprietary locked format when a PAM export is possible."
  - "MUST NOT import a PAM file without verifying its content hashes."
  - "MUST NOT silently drop memories on import; report any memory that cannot be converted."
  - "MUST NOT include memories the owner has deleted in a PAM export."
---

# PAM (Portable AI Memory) 1.0

An open JSON format for portable AI memories that lets a user move preferences, skills, goals, and context between AI assistants. Use it to export or import AI memory instead of leaving it locked inside one provider.

```ts
// Canonical TypeScript snippet: build the smallest valid PAM file.
export const example = {
  schema: "portable-ai-memory",
  schema_version: "1.0",
  owner: { id: "user-123" },
  memories: [
    {
      id: "mem-001",
      type: "skill",
      content: "User is a cloud infrastructure engineer",
      content_hash: "sha256:e1bae3ec291c99eced01fc91b4152a0cef541fccf2034fc11b3f90f4e4d79b6e",
      temporal: { created_at: "2025-01-15T00:00:00Z" },
      provenance: { platform: "chatgpt" },
    },
  ],
};
```

## Sources / Citations

- Official spec: https://portable-ai-memory.org/
- Maintainer / standards body: PAM community
- Version: 1.0
