---
id: "ipv4"
name: "IPv4"
version: "RFC 791"
domain: "networking"
status: "stable"
intents:
  - "ip-addressing"
  - "internet-protocol"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc791.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc791.html"
validator_cli: ""
must_rules:
  - "MUST set the version field to 4 and the header length (IHL) to at least 5 (20 bytes)."
  - "MUST compute the header checksum over the header only and verify it on receipt."
  - "MUST fragment packets larger than the path MTU and reassemble them using identification, flags, and fragment offset."
  - "MUST decrement TTL by at least one at each hop and discard packets whose TTL reaches zero."
must_not_rules:
  - "MUST NOT assume an IPv4 address is globally routable; check for private ranges (RFC 1918) before exposing it."
  - "MUST NOT send packets with a source address that is not owned by the sender."
  - "MUST NOT ignore the DF flag when fragmentation is not permitted."
  - "MUST NOT hardcode 32-bit address space limits into application logic that must also support IPv6."
---

# IPv4 RFC 791

The Internet Protocol version 4 is the original packet delivery protocol of the internet, using 32-bit addresses. Use it for addressing and routing on networks that still run IPv4, always alongside an IPv6 plan.

```ts
import * as net from "node:net";
import * as dgram from "node:dgram";

// Validate an address before using it as a peer.
export function isValidIPv4(address: string): boolean {
  return net.isIPv4(address);
}

// Send a UDP datagram over IPv4; the app must handle loss and ordering itself.
export function sendDatagram(host: string, port: number, payload: Buffer): void {
  if (!net.isIPv4(host)) {
    throw new Error(`Not an IPv4 address: ${host}`);
  }
  const socket = dgram.createSocket("udp4");
  socket.send(payload, port, host, () => socket.close());
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc791.html
- Maintainer / standards body: IETF
- Version: RFC 791
