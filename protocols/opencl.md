---
id: "opencl"
name: "OpenCL"
version: "OpenCL 3.1"
domain: "systems"
status: "stable"
intents:
  - "gpu-compute"
  - "parallel-compute"
official_spec_url: "https://registry.khronos.org/OpenCL/"
schema_url: "https://registry.khronos.org/OpenCL/"
validator_cli: ""
must_rules:
  - "MUST query platform and device capabilities with clGetDeviceInfo and check for each optional feature before using it."
  - "MUST check the error code returned by every OpenCL API call and handle CL_SUCCESS explicitly."
  - "MUST release every context, command queue, memory object, program, and kernel with the matching clRelease call."
  - "MUST set every kernel argument with clSetKernelArg before enqueueing the kernel."
must_not_rules:
  - "MUST NOT assume a device supports OpenCL 3.1 optional features; OpenCL 3.1 makes many 2.x features optional."
  - "MUST NOT read a buffer before the command queue events that write it have completed."
  - "MUST NOT share a single command queue across threads without synchronization."
  - "MUST NOT hardcode work-group sizes; query CL_DEVICE_MAX_WORK_GROUP_SIZE and CL_KERNEL_WORK_GROUP_SIZE first."
---

# OpenCL 3.1

The open standard for parallel programming across CPUs, GPUs, and other accelerators. Use it when one kernel must run on heterogeneous devices from different vendors.

```ts
// Canonical host-side flow for OpenCL 3.1, expressed in TypeScript over a native binding.
// Each step maps to the real C API: clGetPlatformIDs, clGetDeviceIDs, clCreateContext,
// clCreateCommandQueueWithProperties, clCreateProgramWithSource, clBuildProgram,
// clCreateKernel, clSetKernelArg, clEnqueueNDRangeKernel, clEnqueueReadBuffer.
export interface OpenClDevice {
  platformId: number;
  deviceId: number;
  maxWorkGroupSize: number;
}

export function checkDevice(device: OpenClDevice, requiredWorkGroupSize: number): boolean {
  // MUST query capabilities first; never assume a feature or size is supported.
  return device.maxWorkGroupSize >= requiredWorkGroupSize;
}

export const example = checkDevice;
```

## Sources / Citations

- Official spec: https://registry.khronos.org/OpenCL/
- Maintainer / standards body: Khronos Group
- Version: OpenCL 3.1
