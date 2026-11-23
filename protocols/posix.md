---
id: "posix"
name: "POSIX"
version: "POSIX.1-2024 (IEEE Std 1003.1-2024)"
domain: "systems"
status: "stable"
intents:
  - "os-interface"
  - "unix-api"
official_spec_url: "https://pubs.opengroup.org/onlinepubs/9799919799/"
schema_url: "https://pubs.opengroup.org/onlinepubs/9799919799/"
validator_cli: "shellcheck --shell=sh script.sh"
must_rules:
  - "MUST start portable shell scripts with #!/bin/sh and write only POSIX shell syntax, never bash-only constructs."
  - "MUST check the exit status of every command whose failure changes the outcome, and exit nonzero on error."
  - "MUST quote every variable expansion (\"$var\") to prevent word splitting and glob expansion."
  - "MUST use only utilities and options defined in POSIX.1-2024 when the script must run on any conforming system."
must_not_rules:
  - "MUST NOT use bashisms such as [[ ]], arrays, or process substitution in a #!/bin/sh script."
  - "MUST NOT assume GNU-only flags (for example sed -i or grep -P) exist on every POSIX system."
  - "MUST NOT ignore a nonzero exit status from a command that creates or modifies files."
  - "MUST NOT rely on a specific shell's startup files or extensions for script behavior."
---

# POSIX.1-2024 (IEEE Std 1003.1-2024)

The portable operating system interface for Unix-like systems, covering the shell, utilities, and C system calls. Use it when code or scripts must run unchanged across conforming Unix systems.

```ts
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

// Run a POSIX sh script and treat any nonzero exit status as a failure.
export async function runPosixScript(scriptPath: string): Promise<string> {
  const { stdout } = await execFileAsync("/bin/sh", [scriptPath], { shell: false });
  return stdout;
}

export const example = runPosixScript;
```

## Sources / Citations

- Official spec: https://pubs.opengroup.org/onlinepubs/9799919799/
- Maintainer / standards body: IEEE / The Open Group
- Version: POSIX.1-2024 (IEEE Std 1003.1-2024)
