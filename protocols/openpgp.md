---
id: "openpgp"
name: "OpenPGP"
version: "RFC 9580"
domain: "auth"
status: "stable"
intents:
  - "encryption"
  - "digital-signatures"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc9580.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc9580.html"
validator_cli: "gpg --verify signature.asc document.txt"
must_rules:
  - "MUST verify signatures against the signer's public key from a trusted source before trusting data."
  - "MUST use AEAD encryption (OCB or EAX) for new messages per RFC 9580."
  - "MUST include the key fingerprint when referencing a key, not just a short key ID."
  - "MUST protect private keys with a strong passphrase and keep them offline when possible."
must_not_rules:
  - "MUST NOT trust a key fetched from a keyserver without verifying its fingerprint out of band."
  - "MUST NOT use the deprecated MDC-only encryption for new messages."
  - "MUST NOT send the private key or its passphrase over any channel."
  - "MUST NOT sign data you have not read and understood."
---

# OpenPGP RFC 9580

OpenPGP provides encrypted messages and digital signatures using public-key cryptography. Use it for encrypted email, signed software releases, and verifiable file distribution.

```ts
import * as openpgp from "openpgp";

// Encrypt to the recipient's public key with AEAD; only the holder of the private key can read it.
export async function encryptMessage(publicKeyArmored: string, plaintext: string): Promise<string> {
  const publicKey = await openpgp.readKey({ armoredKey: publicKeyArmored });
  return openpgp.encrypt({
    message: await openpgp.createMessage({ text: plaintext }),
    encryptionKeys: publicKey,
  });
}

// Verify the signature before trusting the decrypted content.
export async function decryptAndVerify(
  privateKeyArmored: string,
  passphrase: string,
  publicKeyArmored: string,
  ciphertext: string,
): Promise<string> {
  const privateKey = await openpgp.decryptKey({
    privateKey: await openpgp.readPrivateKey({ armoredKey: privateKeyArmored }),
    passphrase,
  });
  const publicKey = await openpgp.readKey({ armoredKey: publicKeyArmored });
  const { data, signatures } = await openpgp.decrypt({
    message: await openpgp.readMessage({ armoredMessage: ciphertext }),
    decryptionKeys: privateKey,
    verificationKeys: publicKey,
  });
  const valid = await signatures[0].verified;
  if (!valid) {
    throw new Error("Signature verification failed");
  }
  return data as string;
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc9580.html
- Maintainer / standards body: IETF
- Version: RFC 9580
