---
id: "udp"
name: "UDP"
version: "RFC 768"
domain: "networking"
status: "stable"
intents:
  - "datagram-transport"
  - "connectionless"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc768.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc768.html"
validator_cli: ""
must_rules:
  - "MUST include the source port, destination port, length, and checksum fields in every datagram."
  - "MUST handle packet loss, duplication, and reordering at the application layer."
  - "MUST respect the maximum datagram size and fragment at the IP layer only when unavoidable."
  - "MUST set the checksum on IPv6; it is mandatory there."
must_not_rules:
  - "MUST NOT assume delivery, ordering, or duplicate suppression; UDP provides none."
  - "MUST NOT send datagrams larger than the path MTU without handling fragmentation."
  - "MUST NOT use UDP for data that requires guaranteed delivery without an application-level reliability layer."
  - "MUST NOT trust the source address of a UDP packet without verification."
---

# UDP RFC 768

The User Datagram Protocol sends connectionless datagrams with minimal overhead and no delivery guarantees. Use it for DNS, streaming, gaming, and any case where low latency matters more than reliability.

```ts
import * as dgram from "node:dgram";

// UDP has no delivery guarantee: the receiver must tolerate loss and duplicates.
export function startListener(port: number, onMessage: (msg: Buffer, rinfo: dgram.RemoteInfo) => void): dgram.Socket {
  const socket = dgram.createSocket("udp4");
  socket.on("message", onMessage);
  socket.on("error", () => socket.close());
  socket.bind(port);
  return socket;
}

export function sendDatagram(host: string, port: number, payload: Buffer): void {
  const socket = dgram.createSocket("udp4");
  socket.send(payload, port, host, () => socket.close());
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc768.html
- Maintainer / standards body: IETF
- Version: RFC 768
