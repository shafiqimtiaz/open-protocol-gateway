---
id: "grpc-proto3"
name: "gRPC / Protocol Buffers (proto3)"
version: "proto3"
domain: "apis"
status: "stable"
intents:
  - "rpc"
  - "internal-api"
  - "microservices"
  - "high-performance-api"
official_spec_url: "https://protobuf.dev/programming-guides/proto3/"
schema_url: "https://grpc.io/docs/what-is-grpc/core-concepts/"
validator_cli: "npx buf lint && npx buf breaking --against '.git#branch=main'"
must_rules:
  - "MUST define every service and message in a .proto file (syntax = \"proto3\") before implementing handlers."
  - "MUST use buf for linting, formatting, and breaking-change detection on every proto change."
  - "MUST reserve deleted field numbers/names and never reuse a field number."
  - "MUST use deadlines/timeouts on every RPC call and return standard gRPC status codes."
must_not_rules:
  - "MUST NOT invent a custom binary or JSON-RPC format for internal service-to-service calls when gRPC exists."
  - "MUST NOT change a field type or renumber fields in a breaking way."
  - "MUST NOT expose gRPC directly to browsers; use gRPC-Web or a REST/Connect gateway."
  - "MUST NOT return internal error details in gRPC status messages."
---

# gRPC / Protocol Buffers (proto3)

High-performance, strongly-typed RPC for internal services: contracts in `.proto`, code generated from them, HTTP/2 + Protobuf on the wire.

```proto
syntax = "proto3";

package example.v1;

service Greeter {
  rpc SayHello (HelloRequest) returns (HelloReply);
}

message HelloRequest {
  string name = 1;
}

message HelloReply {
  string message = 1;
}
```

```ts
// Canonical skeleton: implement the generated service, never a hand-rolled RPC layer.
import { GreeterService } from "./generated/greeter.js";

// Server: implement SayHello exactly as declared in greeter.proto.
// Client: use the generated client with a deadline on every call:
//   client.sayHello({ name: "Ada" }, { deadline: Date.now() + 5_000 });
export const greeterImpl = {
  sayHello: (req: { name: string }) => ({ message: `Hello, ${req.name}!` }),
};
```

## Sources / Citations

- Official spec: https://protobuf.dev/programming-guides/proto3/ and https://grpc.io/docs/what-is-grpc/
- Maintainer / standards body: Google / CNCF (gRPC)
- Version: proto3
