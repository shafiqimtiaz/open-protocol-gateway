---
id: "semver"
name: "Semantic Versioning"
version: "2.0.0"
domain: "apis"
status: "stable"
intents:
  - "versioning"
  - "release-versioning"
official_spec_url: "https://semver.org/"
schema_url: "https://semver.org/"
validator_cli: "npx semver 1.2.3"
must_rules:
  - "MUST use the MAJOR.MINOR.PATCH format, incrementing MAJOR for breaking changes, MINOR for backwards-compatible features, and PATCH for backwards-compatible fixes."
  - "MUST start at 0.1.0 for initial development and treat 0.x.y versions as unstable, where anything may change."
  - "MUST append pre-release identifiers with a hyphen (for example 1.0.0-alpha.1) and build metadata with a plus sign (for example 1.0.0+20130313144700)."
  - "MUST sort pre-release versions before the associated normal version, with numeric identifiers compared numerically."
must_not_rules:
  - "MUST NOT change a version once it has been published; publish a new version instead."
  - "MUST NOT include leading zeroes in numeric identifiers, such as 1.01.0."
  - "MUST NOT use build metadata to order versions; build metadata is ignored in precedence."
  - "MUST NOT bump MINOR or PATCH for a breaking API change; breaking changes require a MAJOR bump after 1.0.0."
---

# Semantic Versioning 2.0.0

A versioning scheme that gives MAJOR.MINOR.PATCH numbers real meaning: breaking changes bump MAJOR, new backwards-compatible features bump MINOR, and fixes bump PATCH. Use it for every public package, API, and release so consumers can judge upgrade risk from the number alone.

```ts
// Canonical SemVer 2.0.0 handling: parse, validate, and compare versions.
export const SEMVER_RE =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

export function isValidSemver(version: string): boolean {
  return SEMVER_RE.test(version);
}

export function parseSemver(version: string): { major: number; minor: number; patch: number } {
  const match = SEMVER_RE.exec(version);
  if (!match) throw new Error(`Not a valid SemVer 2.0.0 version: ${version}`);
  return { major: Number(match[1]), minor: Number(match[2]), patch: Number(match[3]) };
}

// 1.0.0-alpha < 1.0.0-alpha.1 < 1.0.0-alpha.beta < 1.0.0-beta < 1.0.0-beta.2 < 1.0.0-beta.11 < 1.0.0-rc.1 < 1.0.0
export const precedenceExample = ["1.0.0-alpha", "1.0.0-alpha.1", "1.0.0-beta", "1.0.0"];
```

## Sources / Citations

- Official spec: https://semver.org/
- Maintainer / standards body: SemVer community
- Version: 2.0.0
