---
id: "open-sound-control"
name: "Open Sound Control"
version: "OSC 1.0"
domain: "iot"
status: "stable"
intents:
  - "music"
  - "multimedia-messaging"
official_spec_url: "https://opensoundcontrol.stanford.edu/spec-1_0.html"
schema_url: "https://opensoundcontrol.stanford.edu/spec-1_0.html"
validator_cli: ""
must_rules:
  - "MUST start every OSC address pattern with a forward slash and separate pattern parts with slashes, for example /synth/frequency."
  - "MUST encode every argument with its OSC type tag (i, f, s, b, and the rest of the OSC 1.0 tag set) in the type tag string."
  - "MUST pad the address pattern, type tag string, and each argument to a multiple of 4 bytes."
  - "MUST send a bundle with a timetag when several messages must execute at the same time."
must_not_rules:
  - "MUST NOT send an OSC message without a type tag string, even when the message has no arguments."
  - "MUST NOT use an address pattern that does not start with a slash."
  - "MUST NOT assume the receiver accepts unpadded or misaligned data; alignment to 4-byte boundaries is part of the format."
  - "MUST NOT use OSC 1.1 draft features and call the result OSC 1.0."
---

# Open Sound Control OSC 1.0

A message format for sound, music, and multimedia control over UDP and other transports. Use it when synthesizers, lighting rigs, and performance software must exchange real-time control messages.

```ts
import OSC from "osc-js";

// Send one OSC message: address pattern plus typed arguments.
// The library handles type tags and 4-byte alignment per OSC 1.0.
export function setFrequency(host: string, port: number, frequency: number): void {
  const osc = new OSC({ plugin: new OSC.DatagramPlugin({ send: { host, port } }) });
  osc.open();
  osc.send(new OSC.Message("/synth/frequency", frequency));
  osc.close();
}

export const example = setFrequency;
```

## Sources / Citations

- Official spec: https://opensoundcontrol.stanford.edu/spec-1_0.html
- Maintainer / standards body: CNMAT (UC Berkeley)
- Version: OSC 1.0
