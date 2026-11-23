---
id: "mqtt"
name: "MQTT"
version: "5.0"
domain: "messaging"
status: "stable"
intents:
  - "iot-messaging"
  - "pub-sub"
  - "messaging"
official_spec_url: "https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html"
schema_url: "https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html"
validator_cli: ""
must_rules:
  - "MUST include the protocol name \"MQTT\" and protocol level 5 in the CONNECT packet for MQTT 5.0."
  - "MUST set a keep alive interval and respond to PINGREQ with PINGRESP so a dead peer is detected."
  - "MUST acknowledge QoS 1 publishes with PUBACK and QoS 2 publishes with the PUBREC, PUBREL, and PUBCOMP exchange."
  - "MUST use MQTT 5.0 features such as shared subscriptions and topic aliases only after the broker confirms support."
must_not_rules:
  - "MUST NOT publish retained messages with QoS 0 and expect exactly-once delivery."
  - "MUST NOT use a client identifier that another live client is already using; the broker will disconnect the older session."
  - "MUST NOT assume a message was delivered when no acknowledgement was received at QoS 1 or 2."
  - "MUST NOT put a leading or trailing slash or the # and + wildcards in a publish topic name."
---

# MQTT 5.0

A lightweight publish/subscribe messaging protocol from OASIS for constrained devices and unreliable networks. Publishers send messages to topics, brokers route them to subscribers. Use it for IoT telemetry, device commands, and event fan-out where HTTP is too heavy.

```ts
import mqtt from "mqtt";

// Canonical MQTT 5.0 client: connect with a unique client id, subscribe, then publish at QoS 1.
export const client = mqtt.connect("mqtt://broker.example.com:1883", {
  clientId: "sensor-gateway-001",
  protocolVersion: 5,
  keepalive: 60,
  clean: true,
});

client.on("connect", () => {
  client.subscribe("sensors/+/temperature", { qos: 1 }, (err) => {
    if (err) throw err;
    client.publish("sensors/room-1/temperature", "21.5", { qos: 1, retain: false });
  });
});

client.on("message", (topic, payload) => {
  console.log(`Received on ${topic}: ${payload.toString()}`);
});
```

## Sources / Citations

- Official spec: https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html
- Maintainer / standards body: OASIS
- Version: 5.0
