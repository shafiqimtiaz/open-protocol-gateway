---
id: "tcp"
name: "TCP"
version: "RFC 9293"
domain: "networking"
status: "stable"
intents:
  - "reliable-transport"
  - "byte-stream"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc9293.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc9293.html"
validator_cli: ""
must_rules:
  - "MUST complete the three-way handshake (SYN, SYN-ACK, ACK) before sending data."
  - "MUST use sequence numbers and acknowledgments to guarantee in-order, reliable delivery."
  - "MUST implement retransmission with exponential backoff for unacknowledged segments."
  - "MUST close connections gracefully with FIN and handle half-close states."
must_not_rules:
  - "MUST NOT assume a single send maps to a single receive; TCP is a byte stream with no message boundaries."
  - "MUST NOT ignore window advertisements; respect flow control."
  - "MUST NOT send data before the handshake completes."
  - "MUST NOT reuse a socket in TIME_WAIT for a new connection with the same four-tuple."
---

# TCP RFC 9293

The Transmission Control Protocol provides reliable, ordered, error-checked byte streams over IP. Use it whenever data must arrive complete and in order, such as HTTP, SMTP, and file transfer.

```ts
import * as net from "node:net";

// TCP is a byte stream: buffer incoming data and split on your own message framing.
export function startEchoServer(port: number): net.Server {
  const server = net.createServer((socket) => {
    socket.on("data", (chunk) => {
      socket.write(chunk); // echo back; delivery and order are guaranteed by TCP
    });
    socket.on("error", () => socket.destroy());
  });
  server.listen(port);
  return server;
}

export function sendMessage(host: string, port: number, message: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const client = net.createConnection({ host, port }, () => {
      client.write(message);
    });
    client.once("data", (data) => {
      client.end();
      resolve(data.toString());
    });
    client.once("error", reject);
  });
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc9293.html
- Maintainer / standards body: IETF
- Version: RFC 9293
