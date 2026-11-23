---
id: "verifiable-credentials"
name: "Verifiable Credentials"
version: "VC Data Model 2.0"
domain: "auth"
status: "stable"
intents:
  - "digital-credentials"
  - "identity"
official_spec_url: "https://www.w3.org/TR/vc-data-model-2.0/"
schema_url: "https://www.w3.org/TR/vc-data-model-2.0/"
validator_cli: ""
must_rules:
  - "MUST include @context, type, issuer, validFrom, and credentialSubject in every verifiable credential."
  - "MUST secure credentials with a cryptographic proof (for example Data Integrity) that verifiers can check."
  - "MUST let holders present credentials selectively and minimize the data disclosed."
  - "MUST check credentialStatus and expiration before accepting a credential."
must_not_rules:
  - "MUST NOT issue credentials without verifying the claims about the subject first."
  - "MUST NOT require holders to disclose more attributes than the verifier needs."
  - "MUST NOT treat a verifiable presentation as valid without checking its proof and challenge."
  - "MUST NOT embed a credential's private key material in the credential itself."
---

# Verifiable Credentials VC Data Model 2.0

Verifiable Credentials are tamper-evident, machine-verifiable digital credentials (degrees, licenses, memberships) that a holder controls and a verifier can check without contacting the issuer. Use them for portable, privacy-preserving identity claims.

```ts
// A verifiable credential: issuer, subject, and claims, secured by a proof.
export const exampleCredential = {
  "@context": ["https://www.w3.org/ns/credentials/v2"],
  id: "urn:uuid:12345678-1234-1234-1234-123456789012",
  type: ["VerifiableCredential", "UniversityDegreeCredential"],
  issuer: "did:example:issuer",
  validFrom: "2026-01-01T00:00:00Z",
  credentialSubject: {
    id: "did:example:holder",
    degree: { type: "BachelorDegree", name: "Bachelor of Science" },
  },
  proof: {
    type: "DataIntegrityProof",
    cryptosuite: "eddsa-jcs-2022",
    verificationMethod: "did:example:issuer#key-1",
    proofPurpose: "assertionMethod",
    proofValue: "z3MvR7...",
  },
};

// A verifier must check the proof, the issuer, validFrom, and credentialStatus
// before accepting any claim in credentialSubject.
export function isExpired(credential: { validUntil?: string }): boolean {
  return credential.validUntil !== undefined && new Date(credential.validUntil) < new Date();
}
```

## Sources / Citations

- Official spec: https://www.w3.org/TR/vc-data-model-2.0/
- Maintainer / standards body: W3C
- Version: VC Data Model 2.0
