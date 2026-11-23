---
id: "jwt"
name: "JWT"
version: "RFC 7519"
domain: "auth"
status: "stable"
intents:
  - "tokens"
  - "claims"
  - "authentication"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc7519.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc7519.html"
validator_cli: "jwt decode <token>"
must_rules:
  - "MUST verify the signature with the issuer's key before trusting any claim."
  - "MUST validate exp, nbf, iss, and aud claims on every token."
  - "MUST use a registered signing algorithm and include alg in the header; never accept alg \"none\"."
  - "MUST keep tokens short-lived and rotate signing keys."
must_not_rules:
  - "MUST NOT trust claims in an unverified or unsigned token."
  - "MUST NOT store sensitive data in the payload; JWTs are only base64url-encoded, not encrypted."
  - "MUST NOT accept tokens signed with a different algorithm than expected (algorithm confusion)."
  - "MUST NOT put a JWT in a URL query string where it can leak in logs."
---

# JWT RFC 7519

JSON Web Token is a compact, URL-safe way to carry signed claims between parties. Use it for stateless authentication and authorization tokens that a server can verify without a lookup.

```ts
import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

// Sign with an explicit algorithm and a short expiry.
export async function issueToken(subject: string): Promise<string> {
  return new SignJWT({ role: "user" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(subject)
    .setIssuer("https://auth.example.com")
    .setAudience("https://api.example.com")
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(secret);
}

// Verify signature, issuer, audience, and expiry before trusting any claim.
export async function verifyToken(token: string): Promise<string> {
  const { payload } = await jwtVerify(token, secret, {
    issuer: "https://auth.example.com",
    audience: "https://api.example.com",
    algorithms: ["HS256"],
  });
  return payload.sub!;
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc7519.html
- Maintainer / standards body: IETF
- Version: RFC 7519
