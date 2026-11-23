---
id: "ipv6"
name: "IPv6"
version: "RFC 8200"
domain: "networking"
status: "stable"
intents:
  - "ip-addressing"
  - "internet-protocol"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc8200.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc8200.html"
validator_cli: ""
must_rules:
  - "MUST use 128-bit addresses written in the canonical compressed form of RFC 5952."
  - "MUST include a Hop Limit and decrement it at each hop, discarding packets at zero."
  - "MUST support extension headers in the defined order and process the Hop-by-Hop header first when present."
  - "MUST perform Path MTU Discovery and never fragment in transit; only the source may fragment."
must_not_rules:
  - "MUST NOT assume IPv6 addresses fit in 32-bit fields or IPv4 parsing code."
  - "MUST NOT use the deprecated site-local prefix fec0::/10."
  - "MUST NOT fragment packets in routers; intermediate nodes must send Packet Too Big instead."
  - "MUST NOT disable IPv6 on a host to work around an application bug without fixing the application."
---

# IPv6 RFC 8200

The Internet Protocol version 6 is the successor to IPv4, with 128-bit addresses and a simplified header. Use it for all new networked services so they work on modern, IPv6-only networks.

```ts
import * as net from "node:net";
import * as dgram from "node:dgram";

// Validate an address before using it as a peer.
export function isValidIPv6(address: string): boolean {
  return net.isIPv6(address);
}

// Send a UDP datagram over IPv6.
export function sendDatagram(host: string, port: number, payload: Buffer): void {
  if (!net.isIPv6(host)) {
    throw new Error(`Not an IPv6 address: ${host}`);
  }
  const socket = dgram.createSocket("udp6");
  socket.send(payload, port, host, () => socket.close());
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc8200.html
- Maintainer / standards body: IETF
- Version: RFC 8200
