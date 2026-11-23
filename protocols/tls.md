---
id: "tls"
name: "TLS"
version: "TLS 1.3 (RFC 9846)"
domain: "networking"
status: "stable"
intents:
  - "encryption"
  - "secure-transport"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc9846.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc9846.html"
validator_cli: "openssl s_client -connect example.com:443"
must_rules:
  - "MUST use TLS 1.3 and disable TLS 1.0, TLS 1.1, and all SSL versions."
  - "MUST verify the server certificate chain against a trusted root and check the hostname matches the certificate."
  - "MUST use AEAD cipher suites only; TLS 1.3 removes non-AEAD ciphers."
  - "MUST support forward secrecy with ephemeral Diffie-Hellman key exchange."
must_not_rules:
  - "MUST NOT accept self-signed certificates in production without explicit pinning."
  - "MUST NOT fall back to plaintext when TLS negotiation fails."
  - "MUST NOT use static RSA key exchange or CBC-mode ciphers."
  - "MUST NOT ignore certificate expiry or revocation status."
---

# TLS TLS 1.3 (RFC 9846)

Transport Layer Security 1.3 encrypts traffic between two endpoints with forward secrecy and a one round-trip handshake. Use it for every network connection that carries sensitive data.

```ts
import * as tls from "node:tls";

// TLS 1.3 only, with hostname verification left on (the default).
export function secureConnect(host: string, port = 443): Promise<string> {
  return new Promise((resolve, reject) => {
    const socket = tls.connect({
      host,
      port,
      minVersion: "TLSv1.3",
      servername: host,
    });
    socket.once("secureConnect", () => {
      const cert = socket.getPeerCertificate();
      if (!cert || !cert.valid_to) {
        socket.destroy();
        return reject(new Error("No valid peer certificate"));
      }
      socket.write("GET / HTTP/1.1\r\nHost: " + host + "\r\nConnection: close\r\n\r\n");
      let body = "";
      socket.on("data", (d) => (body += d.toString()));
      socket.on("end", () => resolve(body));
    });
    socket.once("error", reject);
  });
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc9846.html
- Maintainer / standards body: IETF
- Version: TLS 1.3 (RFC 9846)
