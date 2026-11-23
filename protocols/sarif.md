---
id: "sarif"
name: "SARIF"
version: "2.1.0"
domain: "apis"
status: "stable"
intents:
  - "static-analysis"
  - "code-scanning"
official_spec_url: "https://docs.oasis-open.org/sarif/sarif/v2.1.0/sarif-v2.1.0.html"
schema_url: "https://docs.oasis-open.org/sarif/sarif/v2.1.0/errata01/os/schemas/sarif-schema-2.1.0.json"
validator_cli: "npx @microsoft/sarif-multitool validate results.sarif"
must_rules:
  - "MUST set version to \"2.1.0\" and include at least one run object in the runs array."
  - "MUST identify every rule with a stable rule id and a full description in the tool driver rules array."
  - "MUST attach a physicalLocation with an artifactLocation uri and region to every result so it can be located in source."
  - "MUST report the tool name, version, and semantic version in the toolComponent of each run."
must_not_rules:
  - "MUST NOT emit a result without a level or a ruleId that matches a declared rule."
  - "MUST NOT use relative URIs in artifactLocation without a matching originalUriBaseIds entry."
  - "MUST NOT drop the runs array or emit an empty log when a scan completes with no findings; emit one run with an empty results array."
  - "MUST NOT invent custom result properties when a standard SARIF property already covers the data."
---

# SARIF 2.1.0

The Static Analysis Results Interchange Format, an OASIS standard for exchanging static analysis results between tools. Scanners write SARIF logs, and dashboards, editors, and CI systems read them. Use it whenever a linter or scanner needs to report findings to another tool.

```ts
// Canonical minimal SARIF 2.1.0 log. Validate with sarif-multitool before publishing.
export const sarifLog = {
  $schema: "https://json.schemastore.org/sarif-2.1.0.json",
  version: "2.1.0",
  runs: [
    {
      tool: {
        driver: {
          name: "Example Linter",
          version: "1.0.0",
          semanticVersion: "1.0.0",
          rules: [
            {
              id: "EX001",
              name: "NoEval",
              shortDescription: { text: "Do not use eval." },
              fullDescription: { text: "The eval function executes arbitrary code and must not be used." },
              defaultConfiguration: { level: "error" },
            },
          ],
        },
      },
      results: [
        {
          ruleId: "EX001",
          level: "error",
          message: { text: "Do not use eval." },
          locations: [
            {
              physicalLocation: {
                artifactLocation: { uri: "src/index.ts" },
                region: { startLine: 12, startColumn: 3 },
              },
            },
          ],
        },
      ],
    },
  ],
};
```

## Sources / Citations

- Official spec: https://docs.oasis-open.org/sarif/sarif/v2.1.0/sarif-v2.1.0.html
- Maintainer / standards body: OASIS
- Version: 2.1.0
