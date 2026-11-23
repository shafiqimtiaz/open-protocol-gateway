---
id: "spdx"
name: "SPDX"
version: "3.0.1"
domain: "apis"
status: "stable"
intents:
  - "sbom"
  - "license-data"
official_spec_url: "https://spdx.dev/use/specifications/"
schema_url: "https://raw.githubusercontent.com/spdx/spdx-spec/development/v3.0.1/schemas/spdx-schema.json"
validator_cli: "pyspdxtools -i document.spdx.json"
must_rules:
  - "MUST set spdxVersion to \"3.0.1\" and dataLicense to \"CC0-1.0\" in every SPDX document."
  - "MUST give every element a unique SPDXID and record creation info, including who created the document and when."
  - "MUST express licenses with SPDX License List identifiers or license expressions, and use NOASSERTION when the license is unknown."
  - "MUST describe relationships between packages, files, and snippets explicitly instead of implying them by file order."
must_not_rules:
  - "MUST NOT reuse an SPDXID for two different elements in the same document."
  - "MUST NOT claim a license for a component without evidence in the document."
  - "MUST NOT use a free-text license name where a License List identifier exists."
  - "MUST NOT omit the DocumentDescribes relationship that states which package the document describes."
---

# SPDX 3.0.1

The Software Package Data Exchange standard from the Linux Foundation (ISO/IEC 5962) for communicating bill of materials information: components, licenses, copyrights, security data, and build provenance. Use it to share SBOMs and license data between organizations and tools.

```ts
// Canonical SPDX 3.0.1 JSON document. Validate with pyspdxtools before sharing.
export const spdxDocument = {
  "@context": "https://spdx.org/rdf/3.0.1/spdx-context.jsonld",
  "@graph": [
    {
      type: "Document",
      spdxVersion: "3.0.1",
      dataLicense: "CC0-1.0",
      name: "my-app-1.0.0",
      creationInfo: {
        created: "2026-11-23T00:00:00Z",
        createdBy: ["Tool: example-sbom-generator-1.0"],
      },
      rootElement: ["https://example.com/spdxdocs/my-app-1.0.0#SPDXRef-DOCUMENT"],
    },
    {
      type: "Package",
      spdxId: "https://example.com/spdxdocs/my-app-1.0.0#SPDXRef-Package-my-app",
      name: "my-app",
      versionInfo: "1.0.0",
      downloadLocation: "https://example.com/my-app-1.0.0.tar.gz",
      licenseConcluded: "MIT",
      licenseDeclared: "MIT",
    },
  ],
};
```

## Sources / Citations

- Official spec: https://spdx.dev/use/specifications/
- Maintainer / standards body: Linux Foundation / ISO/IEC
- Version: 3.0.1
