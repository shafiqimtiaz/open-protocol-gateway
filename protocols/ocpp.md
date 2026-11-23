---
id: "ocpp"
name: "Open Charge Point Protocol"
version: "OCPP 2.0.1"
domain: "iot"
status: "stable"
intents:
  - "ev-charging"
  - "charge-points"
official_spec_url: "https://openchargealliance.org/protocols/open-charge-point-protocol/"
schema_url: "https://openchargealliance.org/protocols/open-charge-point-protocol/"
validator_cli: ""
must_rules:
  - "MUST send every OCPP-J message as a JSON array [messageTypeId, uniqueId, action, payload], with messageTypeId 2 for a CALL."
  - "MUST reply to every CALL with a CALLRESULT (messageTypeId 3) or a CALLERROR (messageTypeId 4) carrying the same uniqueId."
  - "MUST send BootNotification on startup and wait for an Accepted registration status before starting any transaction."
  - "MUST use a unique message id for every CALL so responses can be matched to their requests."
must_not_rules:
  - "MUST NOT send an OCPP-J message as a JSON object; the array form is the only valid form."
  - "MUST NOT start a transaction (TransactionEvent) before the charge point is registered and accepted."
  - "MUST NOT reuse a uniqueId for a new CALL while the previous exchange with that id is unfinished."
  - "MUST NOT invent custom action names; use only the actions defined in OCPP 2.0.1."
---

# Open Charge Point Protocol OCPP 2.0.1

The open protocol between EV charge points and central management systems. Use it when chargers from one vendor must be managed by a central system from another vendor.

```ts
// OCPP-J message: a JSON array [messageTypeId, uniqueId, action, payload].
// messageTypeId 2 means CALL. The charge point MUST wait for the matching
// CALLRESULT (3) or CALLERROR (4) with the same uniqueId.
export type OcppCall = [2, string, string, Record<string, unknown>];

export function bootNotification(chargePointId: string): OcppCall {
  return [
    2,
    `${chargePointId}-boot-1`,
    "BootNotification",
    { reason: "PowerUp", chargingStation: { model: "Example", vendorName: "Example" } },
  ];
}

export function sendOverWebSocket(socket: WebSocket, call: OcppCall): void {
  socket.send(JSON.stringify(call));
}

export const example = bootNotification;
```

## Sources / Citations

- Official spec: https://openchargealliance.org/protocols/open-charge-point-protocol/
- Maintainer / standards body: Open Charge Alliance
- Version: OCPP 2.0.1
