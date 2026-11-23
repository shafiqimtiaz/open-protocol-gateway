---
id: "asyncapi-3.0-cloudevents-1.0"
name: "AsyncAPI 3.0 + CloudEvents 1.0"
version: "3.0.0 / 1.0"
domain: "messaging"
status: "stable"
intents:
  - "event-driven"
  - "message-broker"
  - "pub-sub"
  - "webhook"
  - "event-contract"
official_spec_url: "https://www.asyncapi.com/docs/reference/specification/v3.0.0"
schema_url: "https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md"
validator_cli: "npx @asyncapi/cli validate asyncapi.yaml"
must_rules:
  - "MUST define every channel, message, and payload in an AsyncAPI 3.0 document before publishing or subscribing."
  - "MUST wrap event payloads in a CloudEvents 1.0 envelope with specversion, id, source, type, and time."
  - "MUST use a globally unique id per event and an immutable, versioned event type (e.g. com.example.user.created.v1)."
  - "MUST declare the message payload as JSON Schema and validate on both producer and consumer."
must_not_rules:
  - "MUST NOT publish undocumented events or ad-hoc JSON payloads with no envelope."
  - "MUST NOT reuse an event id or mutate a published event in place; publish a new versioned event instead."
  - "MUST NOT embed routing or retry logic in the payload; use headers and broker configuration."
  - "MUST NOT change a published event schema in a breaking way without a new versioned type."
---

# AsyncAPI 3.0 + CloudEvents 1.0

AsyncAPI describes event-driven APIs the way OpenAPI describes REST APIs; CloudEvents is the standard envelope every event travels in.

```ts
// Canonical skeleton: a CloudEvents 1.0 envelope around a typed payload.
export interface CloudEvent<T> {
  specversion: "1.0";
  id: string; // globally unique, e.g. crypto.randomUUID()
  source: string; // URI of the producer, e.g. "/orders-service"
  type: string; // versioned, e.g. "com.example.order.created.v1"
  time: string; // RFC 3339 timestamp
  datacontenttype: "application/json";
  data: T;
}

export function makeEvent<T>(source: string, type: string, data: T): CloudEvent<T> {
  return {
    specversion: "1.0",
    id: crypto.randomUUID(),
    source,
    type,
    time: new Date().toISOString(),
    datacontenttype: "application/json",
    data,
  };
}

// Publish only events declared in asyncapi.yaml, on a declared channel.
```

## Sources / Citations

- Official spec: https://www.asyncapi.com/docs/reference/specification/v3.0.0 and https://github.com/cloudevents/spec/blob/v1.0.2/cloudevents/spec.md
- Maintainer / standards body: AsyncAPI Initiative (Linux Foundation) / CNCF
- Version: 3.0.0 / 1.0
