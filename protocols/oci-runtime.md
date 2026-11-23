---
id: "oci-runtime"
name: "OCI Runtime Specification"
version: "1.3.0"
domain: "cloud"
status: "stable"
intents:
  - "container-runtime"
  - "container-lifecycle"
official_spec_url: "https://github.com/opencontainers/runtime-spec/blob/main/spec.md"
schema_url: "https://github.com/opencontainers/runtime-spec/blob/main/spec.md"
validator_cli: ""
must_rules:
  - "MUST provide a config.json in the runtime bundle that declares the process, root filesystem, mounts, and namespaces."
  - "MUST create the container from the bundle with the create operation before starting it."
  - "MUST honor the lifecycle states created, running, paused, stopped, and deleted in order."
  - "MUST set the root filesystem path in config.json to the bundle rootfs directory."
must_not_rules:
  - "MUST NOT start a container that has not been created from a valid bundle."
  - "MUST NOT delete a running container; stop it first."
  - "MUST NOT run a container with host namespaces unless the bundle explicitly requests them."
  - "MUST NOT ignore the runtime state file; state is the source of truth for lifecycle operations."
---

# OCI Runtime Specification 1.3.0

The Open Container Initiative specification for the configuration, execution environment, and lifecycle of a container. A bundle (config.json plus rootfs) is the input, and create, start, pause, stop, and delete are the lifecycle. Use it when building or driving a container runtime.

```ts
import { execFile } from "node:child_process";
import { writeFile } from "node:fs/promises";

// Canonical OCI runtime bundle: config.json plus a rootfs directory, driven through the lifecycle.
export const bundleConfig = {
  ociVersion: "1.3.0",
  process: {
    terminal: false,
    user: { uid: 0, gid: 0 },
    args: ["sh"],
    env: ["PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin", "TERM=xterm"],
    cwd: "/",
  },
  root: { path: "rootfs", readonly: true },
  hostname: "my-container",
  mounts: [{ destination: "/proc", type: "proc", source: "proc" }],
  linux: {
    namespaces: [
      { type: "pid" },
      { type: "network" },
      { type: "ipc" },
      { type: "uts" },
      { type: "mount" },
    ],
  },
};

export async function runContainer(bundleDir: string, containerId: string): Promise<void> {
  await writeFile(`${bundleDir}/config.json`, JSON.stringify(bundleConfig, null, 2));
  // Lifecycle order is fixed: create, then start. Never start before create.
  await new Promise<void>((resolve, reject) =>
    execFile("runc", ["create", "--bundle", bundleDir, containerId], (err) => (err ? reject(err) : resolve())),
  );
  await new Promise<void>((resolve, reject) =>
    execFile("runc", ["start", containerId], (err) => (err ? reject(err) : resolve())),
  );
}
```

## Sources / Citations

- Official spec: https://github.com/opencontainers/runtime-spec/blob/main/spec.md
- Maintainer / standards body: Open Container Initiative
- Version: 1.3.0
