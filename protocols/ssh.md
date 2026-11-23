---
id: "ssh"
name: "SSH"
version: "RFC 4251"
domain: "networking"
status: "stable"
intents:
  - "remote-login"
  - "secure-shell"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc4251.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc4251.html"
validator_cli: "ssh-keygen -lf ~/.ssh/id_ed25519.pub"
must_rules:
  - "MUST authenticate the server host key against a known_hosts entry before sending credentials."
  - "MUST negotiate algorithms both sides support and prefer the strongest mutually supported key exchange."
  - "MUST use public-key authentication with keys of at least 3072-bit RSA or Ed25519."
  - "MUST keep private keys with 0600 permissions and never transmit them."
must_not_rules:
  - "MUST NOT accept an unknown host key without explicit user confirmation."
  - "MUST NOT enable password authentication on internet-facing servers when key auth is available."
  - "MUST NOT share a single private key across users or machines."
  - "MUST NOT use SSH protocol version 1."
---

# SSH RFC 4251

The Secure Shell protocol provides encrypted remote login, command execution, and file transfer. Use it for server administration, Git over SSH, and secure tunnels.

```ts
import { Client } from "ssh2";
import { readFileSync } from "node:fs";

// Connect with public-key auth; the host key is checked against known_hosts by the client.
export async function runRemoteCommand(host: string, command: string): Promise<string> {
  const conn = new Client();
  return new Promise((resolve, reject) => {
    conn
      .on("ready", () => {
        conn.exec(command, (err, stream) => {
          if (err) return reject(err);
          let out = "";
          stream.on("data", (d: Buffer) => (out += d.toString()));
          stream.on("close", () => {
            conn.end();
            resolve(out);
          });
        });
      })
      .on("error", reject)
      .connect({
        host,
        port: 22,
        username: "deploy",
        privateKey: readFileSync(`${process.env.HOME}/.ssh/id_ed25519`),
      });
  });
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc4251.html
- Maintainer / standards body: IETF
- Version: RFC 4251
