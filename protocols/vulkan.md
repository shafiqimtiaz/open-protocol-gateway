---
id: "vulkan"
name: "Vulkan"
version: "Vulkan 1.3"
domain: "systems"
status: "stable"
intents:
  - "graphics"
  - "gpu-compute"
official_spec_url: "https://registry.khronos.org/vulkan/"
schema_url: "https://registry.khronos.org/vulkan/"
validator_cli: "glslangValidator -V shader.vert"
must_rules:
  - "MUST check the VkResult returned by every Vulkan command and handle VK_SUCCESS explicitly."
  - "MUST enable the VK_LAYER_KHRONOS_validation layer during development and fix every validation error it reports."
  - "MUST record command buffers before submitting them and wait on a fence or semaphore before reusing or destroying their resources."
  - "MUST query physical device features and limits with vkGetPhysicalDeviceFeatures and vkGetPhysicalDeviceProperties before using them."
must_not_rules:
  - "MUST NOT use an extension or feature without checking that the physical device supports it."
  - "MUST NOT destroy a Vulkan object while it is still in use by a submitted command buffer."
  - "MUST NOT assume a default validation or error checking layer exists; Vulkan performs no implicit validation."
  - "MUST NOT submit work to a queue family that does not support the required queue flags."
---

# Vulkan 1.3

The low-overhead, cross-platform API for 3D graphics and compute on GPUs. Use it when an application needs explicit control over GPU work, memory, and synchronization across vendors.

```ts
// Canonical Vulkan 1.3 application setup, expressed in TypeScript over a native
// binding. Each field maps to the real VkApplicationInfo and VkInstanceCreateInfo
// structures, and validation layers MUST be enabled during development.
export interface VulkanAppInfo {
  applicationName: string;
  applicationVersion: [number, number, number];
  apiVersion: "1.3";
}

export const appInfo: VulkanAppInfo = {
  applicationName: "example",
  applicationVersion: [1, 0, 0],
  apiVersion: "1.3",
};

export const enabledLayers = ["VK_LAYER_KHRONOS_validation"];

export const example = { appInfo, enabledLayers };
```

## Sources / Citations

- Official spec: https://registry.khronos.org/vulkan/
- Maintainer / standards body: Khronos Group
- Version: Vulkan 1.3
