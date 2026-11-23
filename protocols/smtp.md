---
id: "smtp"
name: "SMTP"
version: "RFC 5321"
domain: "networking"
status: "stable"
intents:
  - "email-sending"
  - "mail-relay"
official_spec_url: "https://www.rfc-editor.org/rfc/rfc5321.html"
schema_url: "https://www.rfc-editor.org/rfc/rfc5321.html"
validator_cli: "swaks --to user@example.com --server mail.example.com"
must_rules:
  - "MUST greet with EHLO (or HELO) and advertise the client domain before sending mail."
  - "MUST use reverse-path and forward-path addresses in MAIL FROM and RCPT TO commands."
  - "MUST terminate the message data with a line containing only a period (CRLF.CRLF)."
  - "MUST return a 250 reply for accepted recipients before accepting message data."
must_not_rules:
  - "MUST NOT act as an open relay; reject mail for recipients outside local domains unless authenticated."
  - "MUST NOT send mail without a valid reverse DNS record and SPF alignment for the sending domain."
  - "MUST NOT use bare line feeds (LF) instead of CRLF in SMTP commands and message data."
  - "MUST NOT expose internal relay topology in Received headers beyond what the spec requires."
---

# SMTP RFC 5321

The Simple Mail Transfer Protocol moves email between mail servers and from clients to servers. Use it to send mail and to relay it between mail transfer agents.

```ts
import nodemailer from "nodemailer";

// Send mail over SMTP with TLS and authentication; MAIL FROM and RCPT TO are handled by the client.
export async function sendMail(to: string, subject: string, text: string) {
  const transporter = nodemailer.createTransport({
    host: "mail.example.com",
    port: 587,
    secure: false,
    requireTLS: true,
    auth: { user: "user@example.com", pass: process.env.SMTP_PASSWORD! },
  });
  await transporter.sendMail({
    from: "user@example.com",
    to,
    subject,
    text,
  });
}
```

## Sources / Citations

- Official spec: https://www.rfc-editor.org/rfc/rfc5321.html
- Maintainer / standards body: IETF
- Version: RFC 5321
