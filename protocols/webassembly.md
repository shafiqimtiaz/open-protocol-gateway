---
id: "webassembly"
name: "WebAssembly"
version: "WebAssembly 3.0"
domain: "web"
status: "stable"
intents:
  - "wasm"
  - "browser-compute"
official_spec_url: "https://webassembly.github.io/spec/core/"
schema_url: "https://webassembly.github.io/spec/core/"
validator_cli: "wasm-validate file.wasm"
must_rules:
  - "MUST validate a WebAssembly module against the core specification before instantiating it."
  - "MUST declare all imports a module needs in its import section; the host must supply them at instantiation."
  - "MUST respect the module memory limits and never access memory outside the declared bounds."
  - "MUST use the application/wasm media type when serving .wasm files over HTTP."
must_not_rules:
  - "MUST NOT instantiate an unvalidated or untrusted WebAssembly module."
  - "MUST NOT assume a module can access the DOM or host APIs directly; it can only use what the host imports."
  - "MUST NOT use shared memory without the threads proposal support and the required cross-origin isolation headers."
  - "MUST NOT invent a custom binary format and call it WebAssembly."
---

# WebAssembly 3.0

WebAssembly is the W3C binary instruction format for a stack-based virtual machine in the browser. Use it to run compiled code at near-native speed for compute-heavy work.

```ts
// Canonical TypeScript snippet showing correct usage.
export async function loadWasm(url: string, imports: WebAssembly.Imports = {}): Promise<WebAssembly.Instance> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch module: ${response.status}`);
  }
  const bytes = await response.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, imports);
  return instance;
}
```

## Sources / Citations

- Official spec: https://webassembly.github.io/spec/core/
- Maintainer / standards body: W3C
- Version: WebAssembly 3.0
