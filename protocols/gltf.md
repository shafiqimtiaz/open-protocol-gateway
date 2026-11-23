---
id: "gltf"
name: "glTF"
version: "glTF 2.0"
domain: "documents"
status: "stable"
intents:
  - "3d-models"
  - "3d-scenes"
official_spec_url: "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html"
schema_url: "https://raw.githubusercontent.com/KhronosGroup/glTF/main/specification/2.0/schema/glTF.schema.json"
validator_cli: "npx gltf-validator file.gltf"
must_rules:
  - "MUST include an asset object with version set to 2.0 in every glTF file."
  - "MUST store vertex data in buffers and describe it with bufferViews and accessors."
  - "MUST reference external images and buffers by URI or embed them in a GLB binary container."
  - "MUST use the model/gltf+json media type for .gltf files and model/gltf-binary for .glb files."
must_not_rules:
  - "MUST NOT use glTF 1.0 properties such as techniques or programs in a glTF 2.0 asset."
  - "MUST NOT reference a buffer, image, or accessor index that does not exist in the asset."
  - "MUST NOT invent custom top-level properties; put vendor data under an extensions object with a declared extension name."
  - "MUST NOT ship a glTF asset without running the glTF Validator on it."
---

# glTF 2.0

glTF is the Khronos standard JSON format for 3D scenes and models. Use it to transmit 3D assets between tools and renderers, with .glb for a single binary file.

```ts
// Canonical TypeScript snippet showing correct usage.
export const gltfAsset = {
  asset: { version: "2.0", generator: "example-exporter" },
  scene: 0,
  scenes: [{ nodes: [0] }],
  nodes: [{ mesh: 0, name: "Cube" }],
  meshes: [{ primitives: [{ attributes: { POSITION: 0 }, indices: 1 }] }],
  buffers: [{ byteLength: 0, uri: "cube.bin" }],
  bufferViews: [],
  accessors: [],
} as const;

export function isGltf2(asset: { version?: string }): boolean {
  return asset.version === "2.0";
}
```

## Sources / Citations

- Official spec: https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html
- Maintainer / standards body: Khronos Group
- Version: glTF 2.0
