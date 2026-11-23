---
id: "oci-image"
name: "OCI Image Specification"
version: "1.1.1"
domain: "cloud"
status: "stable"
intents:
  - "container-images"
  - "image-format"
official_spec_url: "https://github.com/opencontainers/image-spec/blob/main/spec.md"
schema_url: "https://github.com/opencontainers/image-spec/blob/main/spec.md"
validator_cli: "oras pull localhost:5000/hello:v1"
must_rules:
  - "MUST set schemaVersion to 2 and mediaType to application/vnd.oci.image.manifest.v1+json on every image manifest."
  - "MUST reference every layer and the config blob by digest and size in a content descriptor."
  - "MUST order layers bottom to top in the layers array, with the config blob listed separately."
  - "MUST declare the platform (os and architecture) on every manifest in an index."
must_not_rules:
  - "MUST NOT use a Docker media type in an OCI manifest; use the OCI media types."
  - "MUST NOT omit the config blob or set its mediaType to a layer media type."
  - "MUST NOT change a layer digest after publishing; publish a new manifest instead."
  - "MUST NOT assume layer order is irrelevant; layers apply in array order."
---

# OCI Image Specification 1.1.1

The Open Container Initiative format for container images: a manifest, an optional index, filesystem layers, and a configuration. Use it when building, transporting, or unpacking container images with interoperable tools.

```ts
// Canonical OCI image manifest (schemaVersion 2). Validate digests before unpacking any layer.
export const imageManifest = {
  schemaVersion: 2,
  mediaType: "application/vnd.oci.image.manifest.v1+json",
  artifactType: "application/vnd.oci.image.manifest.v1+json",
  config: {
    mediaType: "application/vnd.oci.image.config.v1+json",
    digest: "sha256:44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a",
    size: 7023,
  },
  layers: [
    {
      mediaType: "application/vnd.oci.image.layer.v1.tar+gzip",
      digest: "sha256:9f2a5d5d5b5e0a1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5",
      size: 32654,
    },
  ],
};

export const imageIndex = {
  schemaVersion: 2,
  mediaType: "application/vnd.oci.image.index.v1+json",
  manifests: [
    {
      mediaType: "application/vnd.oci.image.manifest.v1+json",
      digest: "sha256:0c3a6b9e4d5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2",
      size: 1234,
      platform: { architecture: "amd64", os: "linux" },
    },
  ],
};
```

## Sources / Citations

- Official spec: https://github.com/opencontainers/image-spec/blob/main/spec.md
- Maintainer / standards body: Open Container Initiative
- Version: 1.1.1
