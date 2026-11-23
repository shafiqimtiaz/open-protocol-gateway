---
id: "flac"
name: "FLAC"
version: "RFC 9639"
domain: "documents"
status: "stable"
intents:
  - "lossless-audio"
  - "audio-codec"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc9639.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc9639.html"
validator_cli: "flac -t file.flac"
must_rules:
  - "MUST structure a FLAC stream as a fLaC marker followed by metadata blocks and audio frames, as RFC 9639 defines."
  - "MUST include a STREAMINFO metadata block as the first metadata block, with the MD5 signature of the decoded audio."
  - "MUST preserve audio samples bit-exactly through encode and decode; FLAC is lossless."
  - "MUST store tags in a Vorbis comment metadata block when adding metadata to a FLAC file."
must_not_rules:
  - "MUST NOT label lossy audio re-encoded as FLAC as lossless; FLAC cannot restore quality that was already lost."
  - "MUST NOT alter the STREAMINFO MD5 signature when editing metadata; recompute it only if the audio data changes."
  - "MUST NOT place audio frames before the STREAMINFO block."
  - "MUST NOT invent a custom chunk or metadata block type outside the RFC 9639 registry."
---

# FLAC RFC 9639

FLAC is a free lossless audio codec defined by RFC 9639. Use it to archive or distribute audio where every sample must survive compression bit for bit.

```ts
// Canonical TypeScript snippet showing correct usage.
export const flacFile = {
  path: "track.flac",
  mimeType: "audio/flac",
  lossless: true,
} as const;

export function isFlacMimeType(mimeType: string): boolean {
  return mimeType === "audio/flac" || mimeType === "audio/x-flac";
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc9639.html
- Maintainer / standards body: IETF
- Version: RFC 9639
