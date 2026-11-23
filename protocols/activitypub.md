---
id: "activitypub"
name: "ActivityPub"
version: "ActivityPub (W3C Recommendation)"
domain: "web"
status: "stable"
intents:
  - "decentralized-social"
  - "federation"
  - "social-networking"
official_spec_url: "https://www.w3.org/TR/activitypub/"
schema_url: "https://www.w3.org/TR/activitypub/"
validator_cli: ""
must_rules:
  - "MUST represent actors, activities, and objects as JSON-LD with an ActivityStreams 2.0 context."
  - "MUST deliver activities to the inbox of each recipient actor over HTTPS with a signed HTTP request."
  - "MUST expose each actor with an inbox and an outbox collection."
  - "MUST include a type and an id on every ActivityPub object."
must_not_rules:
  - "MUST NOT accept an activity into an inbox without verifying the HTTP signature and the actor identity."
  - "MUST NOT federate content to servers that the actor has blocked."
  - "MUST NOT invent a custom activity type when an ActivityStreams 2.0 type covers the action."
  - "MUST NOT expose private activities in a public outbox collection."
---

# ActivityPub (W3C Recommendation)

ActivityPub is the W3C protocol for decentralized social networking. Use it to build federated services where users on different servers can follow and interact with each other.

```ts
// Canonical TypeScript snippet showing correct usage.
export const activityPubActor = {
  "@context": "https://www.w3.org/ns/activitystreams",
  id: "https://example.com/users/ada",
  type: "Person",
  inbox: "https://example.com/users/ada/inbox",
  outbox: "https://example.com/users/ada/outbox",
  preferredUsername: "ada",
} as const;

export const followActivity = {
  "@context": "https://www.w3.org/ns/activitystreams",
  id: "https://example.com/activities/1",
  type: "Follow",
  actor: activityPubActor.id,
  object: "https://other.example/users/grace",
} as const;
```

## Sources / Citations

- Official spec: https://www.w3.org/TR/activitypub/
- Maintainer / standards body: W3C
- Version: ActivityPub (W3C Recommendation)
