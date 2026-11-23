---
id: "cyclonedx"
name: "CycloneDX"
version: "1.7"
domain: "apis"
status: "stable"
intents:
  - "sbom"
  - "supply-chain"
  - "software-bom"
official_spec_url: "https://cyclonedx.org/specification/overview/"
schema_url: "https://cyclonedx.org/schema/bom-1.7.schema.json"
validator_cli: "cyclonedx-cli validate --input-file bom.json"
must_rules:
  - "MUST set bomFormat to \"CycloneDX\" and specVersion to \"1.7\" in every BOM document."
  - "MUST give every component a bom-ref and list all direct and transitive dependencies in the dependencies array."
  - "MUST record a package URL (purl) or other external reference for each third-party component so it can be matched against vulnerability feeds."
  - "MUST increment the integer version field when re-issuing a BOM for the same subject."
must_not_rules:
  - "MUST NOT omit the metadata block naming the component the BOM describes."
  - "MUST NOT use a specVersion that does not match the schema the BOM validates against."
  - "MUST NOT list a component in components without a matching entry in the dependency graph."
  - "MUST NOT embed license text inline when an SPDX license identifier or license reference applies."
---

# CycloneDX 1.7

A bill of materials standard from OWASP, now an Ecma International standard (ECMA-424), for describing software, hardware, services, and AI/ML components and their dependencies. Generate a BOM for every release and feed it to vulnerability and license scanners.

```ts
// Canonical CycloneDX 1.7 BOM (bom.json). Validate with cyclonedx-cli before publishing.
export const bom = {
  bomFormat: "CycloneDX",
  specVersion: "1.7",
  serialNumber: "urn:uuid:3e671687-395b-41f5-a30f-a589c6d26a89",
  version: 1,
  metadata: {
    timestamp: "2026-11-23T00:00:00Z",
    component: {
      type: "application",
      "bom-ref": "my-app@1.0.0",
      name: "my-app",
      version: "1.0.0",
    },
  },
  components: [
    {
      type: "library",
      "bom-ref": "pkg:npm/lodash@4.17.21",
      name: "lodash",
      version: "4.17.21",
      purl: "pkg:npm/lodash@4.17.21",
      licenses: [{ license: { id: "MIT" } }],
    },
  ],
  dependencies: [
    { ref: "my-app@1.0.0", dependsOn: ["pkg:npm/lodash@4.17.21"] },
    { ref: "pkg:npm/lodash@4.17.21", dependsOn: [] },
  ],
};
```

## Sources / Citations

- Official spec: https://cyclonedx.org/specification/overview/
- Maintainer / standards body: OWASP / Ecma International (TC54)
- Version: 1.7
