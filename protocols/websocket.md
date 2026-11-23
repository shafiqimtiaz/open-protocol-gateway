---
id: "websocket"
name: "WebSocket"
version: "RFC 6455"
domain: "networking"
status: "stable"
intents:
  - "realtime-communication"
  - "full-duplex"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc6455.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc6455.html"
validator_cli: "websocat wss://example.com/socket"
must_rules:
  - "MUST complete the HTTP Upgrade handshake with Sec-WebSocket-Key and Sec-WebSocket-Accept before exchanging frames."
  - "MUST mask all frames sent by the client; servers must reject unmasked client frames."
  - "MUST send Ping frames to detect dead peers and respond to Ping with Pong."
  - "MUST close with a Close frame carrying a valid status code before dropping the TCP connection."
must_not_rules:
  - "MUST NOT send unmasked frames from a client."
  - "MUST NOT assume message boundaries align with TCP segments; reassemble fragmented messages."
  - "MUST NOT trust the Origin header alone for authentication; use a token or session check."
  - "MUST NOT keep idle connections open forever without a heartbeat or timeout."
---

# WebSocket RFC 6455

The WebSocket Protocol upgrades an HTTP connection to a persistent full-duplex channel. Use it for live chat, notifications, collaborative editing, and any realtime push from server to client.

```ts
import { WebSocket } from "ws";

// Connect over wss, send text frames, and answer server pings with pong.
export function connectLive(url: string, token: string): WebSocket {
  const ws = new WebSocket(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  ws.on("open", () => {
    ws.send(JSON.stringify({ type: "hello" }));
  });
  ws.on("ping", () => ws.pong());
  ws.on("message", (data) => {
    console.log("received:", data.toString());
  });
  ws.on("error", () => ws.close(1011, "client error"));
  return ws;
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc6455.html
- Maintainer / standards body: IETF
- Version: RFC 6455
