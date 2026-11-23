---
id: "webauthn"
name: "WebAuthn"
version: "WebAuthn Level 3"
domain: "web"
status: "stable"
intents:
  - "passkeys"
  - "web-authentication"
official_spec_url: "https://www.w3.org/TR/webauthn-3/"
schema_url: "https://www.w3.org/TR/webauthn-3/"
validator_cli: ""
must_rules:
  - "MUST generate a fresh random challenge on the server for every registration and authentication ceremony."
  - "MUST verify the challenge, origin, and relying party ID on the server before accepting a credential."
  - "MUST store the credential public key and sign count, and check the sign count on each authentication."
  - "MUST use the WebAuthn API only in a secure context over HTTPS."
must_not_rules:
  - "MUST NOT accept a credential response whose origin does not match the relying party origin."
  - "MUST NOT reuse a challenge across ceremonies."
  - "MUST NOT store private keys on the server; the authenticator holds the private key."
  - "MUST NOT fall back to a password-only flow and still call the result phishing-resistant."
---

# WebAuthn Level 3

WebAuthn is the W3C standard for public-key authentication on the web, including passkeys. Use it for phishing-resistant sign-in with platform authenticators or security keys.

```ts
// Canonical TypeScript snippet showing correct usage.
export async function registerPasskey(options: PublicKeyCredentialCreationOptions): Promise<PublicKeyCredential> {
  const credential = await navigator.credentials.create({ publicKey: options });
  if (!credential || !(credential instanceof PublicKeyCredential)) {
    throw new Error("Passkey registration failed");
  }
  return credential;
}

export async function authenticatePasskey(options: PublicKeyCredentialRequestOptions): Promise<PublicKeyCredential> {
  const credential = await navigator.credentials.get({ publicKey: options });
  if (!credential || !(credential instanceof PublicKeyCredential)) {
    throw new Error("Passkey authentication failed");
  }
  return credential;
}
```

## Sources / Citations

- Official spec: https://www.w3.org/TR/webauthn-3/
- Maintainer / standards body: W3C
- Version: WebAuthn Level 3
