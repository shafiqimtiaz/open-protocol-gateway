---
id: "saml"
name: "SAML"
version: "SAML 2.0"
domain: "auth"
status: "stable"
intents:
  - "sso"
  - "federated-identity"
official_spec_url: "https://docs.oasis-open.org/security/saml/v2.0/"
schema_url: "https://docs.oasis-open.org/security/saml/v2.0/"
validator_cli: ""
must_rules:
  - "MUST sign SAML assertions and verify the signature against the IdP metadata before trusting them."
  - "MUST validate the Audience, Issuer, and NotOnOrAfter conditions on every assertion."
  - "MUST use the HTTP-POST or HTTP-Redirect binding with TLS for all SAML exchanges."
  - "MUST include a unique ID and IssueInstant on every request and response to prevent replay."
must_not_rules:
  - "MUST NOT accept unsigned assertions in production."
  - "MUST NOT skip validation of the assertion conditions or destination."
  - "MUST NOT use SAML 1.x for new integrations."
  - "MUST NOT log full SAML responses containing assertions in plaintext."
---

# SAML SAML 2.0

Security Assertion Markup Language 2.0 is the XML-based standard for federated single sign-on. Use it when an identity provider must assert a user's identity to a separate service provider.

```ts
import * as samlify from "samlify";
import * as validator from "@authenio/samlify-xsd-schema-validator";

// Build a service provider from IdP metadata; assertions are signature-checked on receipt.
export async function createServiceProvider(idpMetadataXml: string, spEntityId: string) {
  samlify.setSchemaValidator(validator);
  const idp = samlify.IdentityProvider({ metadata: idpMetadataXml });
  const sp = samlify.ServiceProvider({
    entityID: spEntityId,
    authnRequestsSigned: true,
    wantAssertionsSigned: true,
    wantMessageSigned: true,
    assertionConsumerService: [
      {
        Binding: samlify.Constants.BindingNamespace.post,
        Location: "https://app.example.com/saml/acs",
      },
    ],
  });
  return { idp, sp };
}

// Parse and verify the login response; only then trust the asserted identity.
export async function handleLoginResponse(
  sp: samlify.ServiceProvider,
  idp: samlify.IdentityProvider,
  body: Record<string, string>,
): Promise<string> {
  const { extract } = await sp.parseLoginResponse(idp, "post", body);
  return extract.nameID;
}
```

## Sources / Citations

- Official spec: https://docs.oasis-open.org/security/saml/v2.0/
- Maintainer / standards body: OASIS
- Version: SAML 2.0
