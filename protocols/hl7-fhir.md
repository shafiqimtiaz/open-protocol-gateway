---
id: "hl7-fhir"
name: "HL7 FHIR"
version: "R5 (5.0.0)"
domain: "iot"
status: "stable"
intents:
  - "healthcare-data"
  - "health-interoperability"
official_spec_url: "https://hl7.org/fhir/"
schema_url: "https://hl7.org/fhir/"
validator_cli: "java -jar validator_cli.jar resource.json"
must_rules:
  - "MUST include resourceType on every FHIR resource and set it to the exact resource type name, such as Patient or Observation."
  - "MUST declare the FHIR release in use (for example fhirVersion 5.0.0 for R5) in the CapabilityStatement and in Resource.meta where applicable."
  - "MUST validate every resource against the base FHIR schema and any profiles claimed in Resource.meta.profile before exchanging it."
  - "MUST use the RESTful API interactions defined by the specification (read, search, create, update, delete) with the standard search parameter names."
must_not_rules:
  - "MUST NOT mix resource definitions from different FHIR releases (for example R4 fields in an R5 resource) in one exchange."
  - "MUST NOT invent custom resource types; model new concepts with extensions on existing resources or a new profile."
  - "MUST NOT put patient-identifying data in a resource id or in a URL query string outside the specified search parameters."
  - "MUST NOT omit required elements such as Patient.name or Observation.status and expect the receiver to fill them in."
---

# HL7 FHIR R5 (5.0.0)

Fast Healthcare Interoperability Resources, the HL7 standard for exchanging health data as JSON or XML resources over a REST API. Use it when clinical systems must share patient, observation, and care data with each other.

```ts
// Fetch a Patient resource from a FHIR R5 server and check the contract:
// every resource MUST carry resourceType, and the server MUST answer with
// the standard FHIR JSON shape.
export interface FhirPatient {
  resourceType: "Patient";
  id?: string;
  name?: Array<{ family?: string; given?: string[] }>;
}

export async function readPatient(baseUrl: string, id: string): Promise<FhirPatient> {
  const res = await fetch(`${baseUrl}/Patient/${id}`, {
    headers: { Accept: "application/fhir+json" },
  });
  if (!res.ok) {
    throw new Error(`FHIR request failed: ${res.status}`);
  }
  const patient = (await res.json()) as FhirPatient;
  if (patient.resourceType !== "Patient") {
    throw new Error("Response is not a FHIR Patient resource");
  }
  return patient;
}

export const example = readPatient;
```

## Sources / Citations

- Official spec: https://hl7.org/fhir/
- Maintainer / standards body: HL7 International
- Version: R5 (5.0.0)
