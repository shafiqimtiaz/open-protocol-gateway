---
id: "coap"
name: "CoAP"
version: "RFC 7252"
domain: "iot"
status: "stable"
intents:
  - "iot"
  - "constrained-devices"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc7252.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc7252.html"
validator_cli: ""
must_rules:
  - "MUST use Confirmable messages for requests that require delivery assurance, and retransmit them until an Acknowledgement arrives."
  - "MUST include a unique Message ID per exchange and a Token that matches each response to its request."
  - "MUST use the standard response codes (2.01 Created, 2.05 Content, 4.04 Not Found, and the rest of the RFC 7252 code registry) for every response."
  - "MUST use the Observe option (RFC 7641) for subscriptions instead of polling a resource repeatedly."
must_not_rules:
  - "MUST NOT send a Confirmable message without a retransmission timer and a maximum retransmit count."
  - "MUST NOT reuse a Message ID while the previous exchange with that ID is still in progress."
  - "MUST NOT put large payloads in a single UDP datagram; use block-wise transfer (RFC 7959) instead."
  - "MUST NOT expose a CoAP endpoint on the public internet without DTLS; plain CoAP is for trusted local networks only."
---

# CoAP RFC 7252

The Constrained Application Protocol, a REST-like protocol over UDP for low-power devices and lossy networks. Use it when sensors and actuators need HTTP-style resources but cannot afford TCP and HTTP overhead.

```ts
import * as coap from "coap";

// Confirmable GET of a sensor resource. The library handles Message ID,
// Token, and retransmission; the caller MUST check the response code.
export function readTemperature(host: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const req = coap.request({ host, pathname: "/temperature", confirmable: true });
    req.on("response", (res) => {
      if (res.code !== "2.05") {
        reject(new Error(`CoAP error: ${res.code}`));
        return;
      }
      resolve(res.payload.toString("utf8"));
    });
    req.on("error", reject);
    req.end();
  });
}

export const example = readTemperature;
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc7252.html
- Maintainer / standards body: IETF
- Version: RFC 7252
