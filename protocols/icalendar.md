---
id: "icalendar"
name: "iCalendar"
version: "RFC 5545"
domain: "data"
status: "stable"
intents:
  - "calendar"
  - "scheduling"
  - "events"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc5545.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc5545.html"
validator_cli: ""
must_rules:
  - "MUST wrap every calendar object in a VCALENDAR component with VERSION:2.0 and PRODID."
  - "MUST give every VEVENT a globally unique UID that never changes for that event."
  - "MUST write date-time values in the basic format YYYYMMDDTHHMMSSZ for UTC times."
  - "MUST fold lines longer than 75 octets by inserting a CRLF followed by a single space."
must_not_rules:
  - "MUST NOT use a UID that is reused for a different event."
  - "MUST NOT mix floating local times and UTC times for the same event without a TZID."
  - "MUST NOT use bare line breaks other than CRLF in iCalendar content lines."
  - "MUST NOT omit DTSTAMP from a VEVENT."
---

# iCalendar RFC 5545

A text format for calendar events, to-dos, and free/busy information. Use it for .ics files, calendar invites, and scheduling exchange between systems.

```ts
// Canonical TypeScript snippet: build a minimal valid iCalendar document.
export const example = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//Example Inc.//Example Client//EN",
  "BEGIN:VEVENT",
  "UID:1234567890@example.com",
  "DTSTAMP:20261123T000000Z",
  "DTSTART:20261127T170000Z",
  "DTEND:20261127T180000Z",
  "SUMMARY:Move day",
  "END:VEVENT",
  "END:VCALENDAR",
].join("\r\n");
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc5545.html
- Maintainer / standards body: IETF
- Version: RFC 5545
