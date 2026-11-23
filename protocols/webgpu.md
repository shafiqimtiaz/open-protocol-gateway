---
id: "webgpu"
name: "WebGPU"
version: "WebGPU (W3C Recommendation)"
domain: "web"
status: "stable"
intents:
  - "gpu-graphics"
  - "gpu-compute"
official_spec_url: "https://www.w3.org/TR/webgpu/"
schema_url: "https://www.w3.org/TR/webgpu/"
validator_cli: ""
must_rules:
  - "MUST request a GPU adapter and device through navigator.gpu before creating any GPU resources."
  - "MUST check the adapter for a feature or limit before using it, and handle the case where it is unavailable."
  - "MUST write shaders in WGSL and validate them through device creation errors."
  - "MUST destroy GPU resources such as buffers and textures when they are no longer needed."
must_not_rules:
  - "MUST NOT assume WebGPU is available in every browser; feature-detect navigator.gpu first."
  - "MUST NOT submit command buffers that reference destroyed or unmapped resources."
  - "MUST NOT read back GPU buffer contents without mapping the buffer first."
  - "MUST NOT use WebGL shader code in a WebGPU pipeline; WebGPU shaders are WGSL."
---

# WebGPU (W3C Recommendation)

WebGPU is the W3C API for GPU graphics and compute in the browser. Use it for high-performance rendering and parallel computation where WebGL is not enough.

```ts
// Canonical TypeScript snippet showing correct usage.
export async function getGpuDevice(): Promise<GPUDevice> {
  if (!navigator.gpu) {
    throw new Error("WebGPU is not supported in this browser");
  }
  const adapter = await navigator.gpu.requestAdapter();
  if (!adapter) {
    throw new Error("No WebGPU adapter is available");
  }
  return adapter.requestDevice();
}
```

## Sources / Citations

- Official spec: https://www.w3.org/TR/webgpu/
- Maintainer / standards body: W3C
- Version: WebGPU (W3C Recommendation)
