---
id: "imap"
name: "IMAP"
version: "RFC 9051"
domain: "networking"
status: "stable"
intents:
  - "email-access"
  - "mailbox"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc9051.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc9051.html"
validator_cli: ""
must_rules:
  - "MUST authenticate before issuing any command other than CAPABILITY, NOOP, or LOGOUT."
  - "MUST use UID-based commands (UID FETCH, UID STORE) for stable message references instead of volatile sequence numbers."
  - "MUST issue SELECT or EXAMINE to open a mailbox before fetching messages from it."
  - "MUST handle untagged EXISTS and EXPUNGE responses to keep local mailbox state in sync."
must_not_rules:
  - "MUST NOT store user passwords in plaintext or send credentials over an unencrypted connection."
  - "MUST NOT assume sequence numbers stay valid across sessions."
  - "MUST NOT expunge messages without an explicit user action."
  - "MUST NOT poll with repeated NOOP when IDLE is available for push updates."
---

# IMAP RFC 9051

The Internet Message Access Protocol lets clients read, search, and manage mail stored on a server. Use it for mail clients and any service that needs server-side mailbox access.

```ts
import { ImapFlow } from "imapflow";

// Connect over TLS, select a mailbox, then fetch by UID.
export async function listUnread(): Promise<string[]> {
  const client = new ImapFlow({
    host: "imap.example.com",
    port: 993,
    secure: true,
    auth: { user: "user@example.com", pass: process.env.IMAP_PASSWORD! },
  });
  await client.connect();
  const lock = await client.getMailboxLock("INBOX");
  try {
    const subjects: string[] = [];
    for await (const msg of client.fetch({ seen: false }, { envelope: true, uid: true })) {
      subjects.push(msg.envelope.subject ?? "(no subject)");
    }
    return subjects;
  } finally {
    lock.release();
    await client.logout();
  }
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc9051.html
- Maintainer / standards body: IETF
- Version: RFC 9051
