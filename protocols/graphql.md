---
id: "graphql"
name: "GraphQL"
version: "September 2026"
domain: "apis"
status: "stable"
intents:
  - "graphql-api"
  - "api-query"
official_spec_url: "https://spec.graphql.org/"
schema_url: "https://spec.graphql.org/"
validator_cli: "graphql-inspector validate ./schema.graphql ./documents/"
must_rules:
  - "MUST define every type, field, and argument in the schema before clients query it."
  - "MUST return errors in the errors array with message, locations, and path, and return partial data alongside errors when execution partially succeeds."
  - "MUST keep the schema backwards compatible: only add new fields and types, never remove or rename existing ones without a new version."
  - "MUST validate every incoming document against the schema and reject unknown fields, arguments, and directives."
must_not_rules:
  - "MUST NOT expose a field that returns data the requester is not authorized to see; enforce authorization in resolvers, not in the client."
  - "MUST NOT allow unbounded nested queries; enforce query depth and complexity limits."
  - "MUST NOT use the __schema or __type introspection fields to leak internal types in production."
  - "MUST NOT return a 200 OK with an empty data object and no errors entry for a failed operation."
---

# GraphQL September 2026

A query language and runtime for APIs. Clients ask for exactly the fields they need against a typed schema, and the server resolves them. Use it when clients need flexible, typed access to related data over a single endpoint.

```ts
// Canonical GraphQL schema (SDL) plus a query document. Validate both with graphql-inspector.
export const schema = /* GraphQL */ `
  type Query {
    user(id: ID!): User
  }

  type User {
    id: ID!
    name: String!
  }
`;

export const query = /* GraphQL */ `
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
    }
  }
`;

export const variables = { id: "1" };
```

## Sources / Citations

- Official spec: https://spec.graphql.org/
- Maintainer / standards body: GraphQL Foundation
- Version: September 2026
