---
id: "protobuf"
name: "Protocol Buffers"
version: "proto3"
domain: "data"
status: "stable"
intents:
  - "binary-serialization"
  - "rpc-data"
official_spec_url: "https://protobuf.dev/"
schema_url: "https://protobuf.dev/"
validator_cli: "protoc --decode=MyMessage schema.proto < data.bin"
must_rules:
  - "MUST define messages in a .proto file with proto3 syntax before serializing data."
  - "MUST assign a unique field number to every field and never reuse a number from a removed field."
  - "MUST reserve field numbers and names of removed fields to prevent accidental reuse."
  - "MUST use proto3 default-value semantics: unset scalar fields read as their zero value."
must_not_rules:
  - "MUST NOT change the type or wire type of an existing field number."
  - "MUST NOT renumber an existing field."
  - "MUST NOT use required fields in proto3; they do not exist."
  - "MUST NOT hand-write protobuf bytes; always generate code from the .proto file."
---

# Protocol Buffers proto3

A language-neutral, binary serialization format defined by .proto schemas. Use it for compact, versioned, cross-language data exchange, especially with gRPC.

```ts
// Canonical TypeScript snippet: define and use a proto3 message with protobuf-ts.
// schema.proto:
//   syntax = "proto3";
//   message Person { string name = 1; int32 age = 2; }
import { Person } from "./gen/person_pb";

export const example = Person.create({ name: "Ada Lovelace", age: 36 });
export const encoded: Uint8Array = Person.toBinary(example);
export const decoded: Person = Person.fromBinary(encoded);
```

## Sources / Citations

- Official spec: https://protobuf.dev/
- Maintainer / standards body: Google
- Version: proto3
