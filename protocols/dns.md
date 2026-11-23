---
id: "dns"
name: "DNS"
version: "RFC 1035"
domain: "networking"
status: "stable"
intents:
  - "domain-names"
  - "name-resolution"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc1035.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc1035.html"
validator_cli: "named-checkzone example.com db.example.com"
must_rules:
  - "MUST use fully qualified domain names ending in a trailing dot in zone files to avoid unwanted origin appending."
  - "MUST set a TTL on every resource record and keep SOA timers (refresh, retry, expire, minimum) consistent across authoritative servers."
  - "MUST respond with RCODE 3 (NXDOMAIN) only when the queried name truly does not exist in the zone."
  - "MUST support both UDP and TCP on port 53, falling back to TCP when a response is truncated (TC bit set)."
must_not_rules:
  - "MUST NOT place a CNAME record at the zone apex alongside other record types."
  - "MUST NOT return wildcard answers for names that exist as explicit records."
  - "MUST NOT allow unauthenticated zone transfers (AXFR) to arbitrary requesters."
  - "MUST NOT hardcode IP addresses where a DNS name should be resolved at runtime."
---

# DNS RFC 1035

The Domain Name System maps human readable domain names to IP addresses and other records. Use it whenever an application needs to resolve a name, publish a service, or look up mail routing.

```ts
import { promises as dns } from "node:dns";

// Resolve a hostname to its addresses; let the resolver handle CNAMEs and TTLs.
export async function resolveHost(hostname: string): Promise<string[]> {
  const addresses = await dns.resolve4(hostname);
  return addresses;
}

// Look up MX records before sending mail so the right mail server is used.
export async function resolveMailServer(domain: string): Promise<string> {
  const mx = await dns.resolveMx(domain);
  const best = mx.sort((a, b) => a.priority - b.priority)[0];
  return best.exchange;
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc1035.html
- Maintainer / standards body: IETF
- Version: RFC 1035
