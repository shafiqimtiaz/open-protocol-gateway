---
id: "opus"
name: "Opus"
version: "RFC 6716"
domain: "documents"
status: "stable"
intents:
  - "audio-codec"
  - "voice-audio"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc6716.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc6716.html"
validator_cli: "opusinfo file.opus"
must_rules:
  - "MUST encode audio with the Opus codec defined in RFC 6716 when Opus is the chosen codec."
  - "MUST signal Opus in Ogg containers with an OpusHead header and an OpusTags header."
  - "MUST use a 48 kHz internal sampling rate for Opus frames, resampling input audio as needed."
  - "MUST set the channel mapping and pre-skip values in OpusHead correctly for the encoded stream."
must_not_rules:
  - "MUST NOT label a stream as Opus when it was encoded with Vorbis, AAC, or any other codec."
  - "MUST NOT omit the OpusHead header from an Ogg Opus file; decoders need it to interpret the stream."
  - "MUST NOT assume a fixed bitrate; Opus is variable bitrate by design and the bitrate adapts to content."
  - "MUST NOT invent a custom header for Opus streams outside the Ogg Opus specification."
---

# Opus RFC 6716

Opus is the IETF audio codec for interactive speech and music, defined by RFC 6716. Use it for voice calls, streaming, and any audio where low latency matters.

```ts
// Canonical TypeScript snippet showing correct usage.
export const opusAudio = {
  src: "https://example.com/call.opus",
  type: 'audio/ogg; codecs="opus"',
  sampleRateHz: 48000,
} as const;

export function supportsOpus(): boolean {
  const audio = document.createElement("audio");
  return audio.canPlayType(opusAudio.type) !== "";
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc6716.html
- Maintainer / standards body: IETF
- Version: RFC 6716
