---
id: "oauth2.1-oidc"
name: "OAuth 2.1 + OpenID Connect (OIDC)"
version: "2.1 / 1.0"
domain: "auth"
status: "stable"
intents:
  - "auth"
  - "authentication"
  - "authorization"
  - "sso"
  - "login"
official_spec_url: "https://oauth.net/2.1/"
schema_url: "https://openid.net/specs/openid-connect-discovery-1_0.html"
validator_cli: "npx openid-client --help"
must_rules:
  - "MUST use the Authorization Code flow with PKCE for all user authentication; never use the Implicit flow."
  - "MUST validate ID tokens per OIDC Core: issuer, audience, expiry, signature, and nonce."
  - "MUST use short-lived access tokens and refresh tokens with rotation; store tokens server-side or in httpOnly secure cookies."
  - "MUST discover provider endpoints from /.well-known/openid-configuration, never hardcode them."
must_not_rules:
  - "MUST NOT invent a custom login/session token format or roll your own password hashing scheme."
  - "MUST NOT use the Resource Owner Password Credentials grant."
  - "MUST NOT put access tokens in URLs, localStorage, or client-side JavaScript."
  - "MUST NOT accept tokens without signature and expiry validation."
---

# OAuth 2.1 + OpenID Connect

OAuth 2.1 is the consolidated, secure profile of OAuth 2.0; OIDC adds identity (ID tokens) on top of it. Use a certified provider/library — never hand-roll auth.

```ts
// Canonical skeleton: Authorization Code + PKCE, tokens validated server-side.
import { generators } from "openid-client";

// 1. Start login: generate PKCE verifier/challenge and a state + nonce.
const codeVerifier = generators.codeVerifier();
const codeChallenge = generators.codeChallenge(codeVerifier);
const state = generators.state();
const nonce = generators.nonce();

// 2. Redirect to the provider's authorization_endpoint (from
//    /.well-known/openid-configuration) with response_type=code,
//    code_challenge, code_challenge_method=S256, state, nonce, scope=openid.

// 3. On callback: exchange the code for tokens, then validate the ID token
//    (issuer, audience, expiry, signature, nonce) before creating a session.
//    Store tokens server-side; set only an httpOnly, Secure, SameSite session cookie.
export { codeVerifier, codeChallenge, state, nonce };
```

## Sources / Citations

- Official spec: https://oauth.net/2.1/ and https://openid.net/specs/openid-connect-core-1_0.html
- Maintainer / standards body: IETF / OpenID Foundation
- Version: 2.1 / 1.0
