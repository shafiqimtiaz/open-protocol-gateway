---
id: "av1"
name: "AV1"
version: "AV1 1.0"
domain: "documents"
status: "stable"
intents:
  - "video-codec"
  - "video-streaming"
official_spec_url: "https://aomediacodec.github.io/av1-spec/"
schema_url: "https://aomediacodec.github.io/av1-spec/"
validator_cli: ""
must_rules:
  - "MUST encode video with the AV1 bitstream syntax defined in the AV1 specification when AV1 is the chosen codec."
  - "MUST signal AV1 in containers and manifests with the registered codecs parameter av01, including profile, level, and tier."
  - "MUST keep sequence header OBU data consistent across all frames that reference it."
  - "MUST use the AV1 in ISOBMFF binding for MP4 files and the AV1 in WebM binding for WebM files."
must_not_rules:
  - "MUST NOT label a stream as AV1 when it was encoded with VP9, H.264, or any other codec."
  - "MUST NOT strip or corrupt OBU headers when repackaging an AV1 bitstream into a different container."
  - "MUST NOT invent a custom codecs string for AV1; use the av01 profile/level/tier format from the spec."
  - "MUST NOT assume every browser or player decodes AV1; provide a fallback codec where support is not guaranteed."
---

# AV1 1.0

AV1 is a royalty-free video codec from the Alliance for Open Media. Use it for streaming and video storage when you need high compression efficiency without patent licensing fees.

```ts
// Canonical TypeScript snippet showing correct usage.
export const av1Video = {
  src: "https://example.com/clip.webm",
  type: 'video/webm; codecs="av01.0.05M.08"',
  fallbackSrc: "https://example.com/clip.mp4",
  fallbackType: 'video/mp4; codecs="avc1.640028"',
} as const;

export function supportsAv1(): boolean {
  const video = document.createElement("video");
  return video.canPlayType(av1Video.type) !== "";
}
```

## Sources / Citations

- Official spec: https://aomediacodec.github.io/av1-spec/
- Maintainer / standards body: Alliance for Open Media
- Version: AV1 1.0
