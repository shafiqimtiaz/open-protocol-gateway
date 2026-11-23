---
id: "png"
name: "PNG"
version: "PNG 3"
domain: "documents"
status: "stable"
intents:
  - "images"
  - "raster-images"
official_spec_url: "https://www.w3.org/TR/png-3/"
schema_url: "https://www.w3.org/TR/png-3/"
validator_cli: "pngcheck file.png"
must_rules:
  - "MUST start every PNG file with the 8-byte PNG signature followed by an IHDR chunk."
  - "MUST include an IEND chunk as the final chunk of the file."
  - "MUST store a correct CRC32 for every chunk."
  - "MUST use the image/png media type and the .png extension for PNG files."
must_not_rules:
  - "MUST NOT use lossy compression on a PNG; PNG is a lossless raster format."
  - "MUST NOT write a chunk with a length that does not match its data."
  - "MUST NOT place image data chunks before the IHDR chunk."
  - "MUST NOT invent a custom chunk type without following the PNG chunk naming rules for ancillary and private chunks."
---

# PNG 3

PNG is the W3C lossless raster image format. Use it for screenshots, diagrams, logos, and any image where exact pixels and transparency matter.

```ts
// Canonical TypeScript snippet showing correct usage.
export const pngImage = {
  path: "diagram.png",
  mimeType: "image/png",
  signature: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
} as const;

export function isPng(bytes: Uint8Array): boolean {
  return pngImage.signature.every((byte, i) => bytes[i] === byte);
}
```

## Sources / Citations

- Official spec: https://www.w3.org/TR/png-3/
- Maintainer / standards body: W3C
- Version: PNG 3
