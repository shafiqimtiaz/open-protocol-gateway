---
id: "quic"
name: "QUIC"
version: "RFC 9000"
domain: "networking"
status: "stable"
intents:
  - "udp-transport"
  - "http3-transport"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc9000.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc9000.html"
validator_cli: ""
must_rules:
  - "MUST run over UDP and negotiate a version both endpoints support, falling back on Version Negotiation packets."
  - "MUST encrypt all payloads with TLS 1.3; QUIC has no unencrypted mode."
  - "MUST use connection IDs so a connection survives IP address or port changes."
  - "MUST multiplex independent streams so loss on one stream does not stall the others."
must_not_rules:
  - "MUST NOT assume in-order delivery across streams; order is guaranteed only within a single stream."
  - "MUST NOT send QUIC over TCP; the protocol requires UDP datagrams."
  - "MUST NOT reuse a connection ID across unrelated connections."
  - "MUST NOT skip congestion control; QUIC congestion control is mandatory."
---

# QUIC RFC 9000

QUIC is a secure UDP-based transport protocol with built-in TLS 1.3 encryption, stream multiplexing, and connection migration. Use it as the transport for HTTP/3 and for latency sensitive services that need fast, secure handshakes.

```ts
import { createQuicSocket } from "node:quic";

// Open a QUIC client session over UDP; all traffic is TLS 1.3 encrypted.
export async function openSession(host: string, port: number) {
  const socket = createQuicSocket({ client: { alpn: "h3" } });
  const session = await socket.connect({ address: host, port });
  const stream = await session.openStream();
  stream.end("GET / HTTP/3\r\n");
  let body = "";
  for await (const chunk of stream) {
    body += chunk;
  }
  socket.close();
  return body;
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc9000.html
- Maintainer / standards body: IETF
- Version: RFC 9000
