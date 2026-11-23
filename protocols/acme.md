---
id: "acme"
name: "ACME"
version: "RFC 8555"
domain: "auth"
status: "stable"
intents:
  - "certificates"
  - "certificate-automation"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc8555.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc8555.html"
validator_cli: "certbot certonly --standalone -d example.com"
must_rules:
  - "MUST prove control of each domain via an HTTP-01, DNS-01, or TLS-ALPN-01 challenge before issuance."
  - "MUST use a fresh account key or an external account binding when the CA requires it."
  - "MUST renew certificates before expiry, typically when 30 days remain or two-thirds of lifetime has passed."
  - "MUST serve the challenge response only on the exact path or DNS record the CA expects."
must_not_rules:
  - "MUST NOT share one ACME account key across unrelated services."
  - "MUST NOT leave challenge tokens or validation files publicly accessible after issuance."
  - "MUST NOT request certificates for domains you do not control."
  - "MUST NOT ignore rate limits; back off and retry instead of hammering the CA."
---

# ACME RFC 8555

The Automatic Certificate Management Environment protocol automates the issuance and renewal of X.509 certificates. Use it to get and renew TLS certificates without manual steps.

```ts
import * as acme from "acme-client";

// Create an order, satisfy the HTTP-01 challenge, then finalize to get the certificate.
export async function orderCertificate(domain: string): Promise<string> {
  const client = new acme.Client({
    directoryUrl: acme.directory.letsencrypt.production,
    accountKey: await acme.forge.createPrivateKey(),
  });
  const [key, csr] = await acme.forge.createCsr({
    commonName: domain,
  });
  const cert = await client.auto({
    csr,
    email: "admin@example.com",
    termsOfServiceAgreed: true,
    challengeCreateFn: async (authz, challenge, keyAuthorization) => {
      // Serve keyAuthorization at /.well-known/acme-challenge/<token>
      await serveChallenge(challenge.token, keyAuthorization);
    },
    challengeRemoveFn: async (authz, challenge) => {
      await removeChallenge(challenge.token);
    },
  });
  void key;
  return cert;
}

declare function serveChallenge(token: string, keyAuthorization: string): Promise<void>;
declare function removeChallenge(token: string): Promise<void>;
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc8555.html
- Maintainer / standards body: IETF
- Version: RFC 8555
