---
id: "opc-ua"
name: "OPC UA"
version: "OPC UA (IEC 62541)"
domain: "iot"
status: "stable"
intents:
  - "industrial-automation"
  - "industrial-data"
official_spec_url: "https://reference.opcfoundation.org/"
schema_url: "https://reference.opcfoundation.org/"
validator_cli: ""
must_rules:
  - "MUST address every node by its full NodeId (namespace index plus identifier) and never by a bare browse name."
  - "MUST use a secure transport profile with signing and encryption (for example Basic256Sha256) for any session outside a trusted network."
  - "MUST create a session with ActivateSession and check the server's application certificate before exchanging data."
  - "MUST use subscriptions with monitored items and publish requests for live data instead of polling Read calls in a loop."
must_not_rules:
  - "MUST NOT connect with SecurityPolicy None on a production network."
  - "MUST NOT accept a server certificate without validating it against a trusted store."
  - "MUST NOT hardcode NodeIds from one server and assume another server uses the same namespace indexes."
  - "MUST NOT write to a node without checking its AccessLevel and UserAccessLevel first."
---

# OPC UA (IEC 62541)

Open Platform Communications Unified Architecture, the standard for industrial machine-to-machine communication with an address space of typed nodes. Use it when factory equipment, PLCs, and SCADA systems must share live data securely.

```ts
import { OPCUAClient, AttributeIds } from "node-opcua-client";

// Connect with a signed and encrypted session, then read one node by NodeId.
export async function readNode(endpointUrl: string, nodeId: string): Promise<unknown> {
  const client = OPCUAClient.create({ endpointMustExist: true });
  await client.connect(endpointUrl);
  const session = await client.createSession();
  try {
    const result = await session.read({ nodeId, attributeId: AttributeIds.Value });
    if (result.statusCode.value !== 0) {
      throw new Error(`OPC UA read failed: ${result.statusCode.toString()}`);
    }
    return result.value?.value;
  } finally {
    await session.close();
    await client.disconnect();
  }
}

export const example = readNode;
```

## Sources / Citations

- Official spec: https://reference.opcfoundation.org/
- Maintainer / standards body: OPC Foundation / IEC
- Version: OPC UA (IEC 62541)
