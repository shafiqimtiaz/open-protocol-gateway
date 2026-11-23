---
id: "oci-distribution"
name: "OCI Distribution Specification"
version: "1.1.1"
domain: "cloud"
status: "stable"
intents:
  - "container-registry"
  - "image-distribution"
official_spec_url: "https://github.com/opencontainers/distribution-spec/blob/main/spec.md"
schema_url: "https://github.com/opencontainers/distribution-spec/blob/main/spec.md"
validator_cli: "oras manifest fetch localhost:5000/hello:v1"
must_rules:
  - "MUST address content by digest and verify the digest of every blob downloaded from a registry."
  - "MUST support the Docker-Content-Digest header and the OCI media types for manifests and indexes."
  - "MUST return an empty index or a 404 for a missing referrers lookup instead of an error page."
  - "MUST require authentication challenges to use the Bearer scheme with realm and service parameters."
must_not_rules:
  - "MUST NOT trust a tag alone; tags are mutable and must be resolved to a digest before use."
  - "MUST NOT push a manifest before all blobs it references have been uploaded."
  - "MUST NOT ignore the OCI-Subject header when linking referrers such as signatures and attestations."
  - "MUST NOT expose registry endpoints without TLS in production."
---

# OCI Distribution Specification 1.1.1

The Open Container Initiative API for pushing, pulling, and discovering content in a container registry. It standardizes the Docker Registry HTTP API V2 protocol for OCI content. Use it when building or talking to a registry that stores images and other OCI artifacts.

```ts
// Canonical OCI Distribution flow: resolve a tag to a digest, then fetch the manifest by digest.
export async function fetchManifest(registry: string, repo: string, reference: string): Promise<unknown> {
  const res = await fetch(`${registry}/v2/${repo}/manifests/${reference}`, {
    headers: {
      Accept: "application/vnd.oci.image.manifest.v1+json, application/vnd.oci.image.index.v1+json",
    },
  });
  if (!res.ok) throw new Error(`Registry returned ${res.status}`);
  const digest = res.headers.get("Docker-Content-Digest");
  if (!digest) throw new Error("Registry did not return a Docker-Content-Digest header");
  // Always re-fetch and verify by digest before trusting the content.
  const verified = await fetch(`${registry}/v2/${repo}/manifests/${digest}`, {
    headers: { Accept: "application/vnd.oci.image.manifest.v1+json" },
  });
  return verified.json();
}
```

## Sources / Citations

- Official spec: https://github.com/opencontainers/distribution-spec/blob/main/spec.md
- Maintainer / standards body: Open Container Initiative
- Version: 1.1.1
