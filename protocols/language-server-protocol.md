---
id: "language-server-protocol"
name: "Language Server Protocol"
version: "3.18"
domain: "apis"
status: "stable"
intents:
  - "editor-tooling"
  - "language-server"
official_spec_url: "https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/"
schema_url: "https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/"
validator_cli: ""
must_rules:
  - "MUST negotiate capabilities in the initialize request and honor only the capabilities both sides declared."
  - "MUST identify every document by its URI and version, and apply edits only to the version they were computed against."
  - "MUST send progress and diagnostics as notifications and never block the client while waiting for a response to a notification."
  - "MUST use the standard request and notification method names defined in the specification, such as textDocument/hover and textDocument/publishDiagnostics."
must_not_rules:
  - "MUST NOT assume a document version or position is still current after a didChange notification has arrived."
  - "MUST NOT invent custom method names when a standard LSP method covers the feature."
  - "MUST NOT send a response to a notification."
  - "MUST NOT crash or hang on an unknown capability; ignore capabilities the server did not declare."
---

# Language Server Protocol 3.18

A protocol that lets any editor talk to any language server for completion, hover, diagnostics, and refactoring. The editor owns the UI, the server owns language smarts. Use it to add language support to an editor without reimplementing the language.

```ts
// Canonical LSP 3.18 initialize params and a hover request over JSON-RPC.
export const initializeParams = {
  processId: null,
  rootUri: "file:///workspace/my-project",
  capabilities: {
    textDocument: {
      hover: { dynamicRegistration: false, contentFormat: ["markdown", "plaintext"] },
      publishDiagnostics: { relatedInformation: true },
    },
  },
};

export const hoverRequest = {
  jsonrpc: "2.0",
  id: 1,
  method: "textDocument/hover",
  params: {
    textDocument: { uri: "file:///workspace/my-project/src/index.ts" },
    position: { line: 10, character: 4 },
  },
};
```

## Sources / Citations

- Official spec: https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/
- Maintainer / standards body: Microsoft
- Version: 3.18
