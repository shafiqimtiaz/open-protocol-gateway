---
id: "openmp"
name: "OpenMP"
version: "6.1"
domain: "systems"
status: "stable"
intents:
  - "parallel-programming"
  - "shared-memory"
official_spec_url: "https://www.openmp.org/specifications/"
schema_url: "https://www.openmp.org/specifications/"
validator_cli: ""
must_rules:
  - "MUST guard shared variables with the correct data-sharing clause (shared, private, firstprivate, or reduction) on every parallel region."
  - "MUST declare a reduction clause when multiple threads accumulate into the same variable."
  - "MUST place a barrier or an explicit synchronization point before any thread reads data written by other threads."
  - "MUST compile with OpenMP enabled (for example -fopenmp) or the directives are silently ignored as comments."
must_not_rules:
  - "MUST NOT write to a shared variable from multiple threads without synchronization or a reduction clause."
  - "MUST NOT assume a loop iteration count divides evenly across threads; let the runtime schedule the work."
  - "MUST NOT call OpenMP runtime routines outside a parallel region and expect parallel behavior."
  - "MUST NOT use features removed in OpenMP 6.0, such as directives deprecated in versions 5.0, 5.1, and 5.2."
---

# OpenMP 6.1

The directive-based API for shared-memory parallel programming in C, C++, and Fortran. Use it when loops and tasks on a multicore machine must run in parallel without rewriting the program around threads.

```ts
// OpenMP is a C, C++, and Fortran API, so the canonical usage is the directive
// form below. This TypeScript constant holds the exact OpenMP 6.1 source for a
// parallel loop with a reduction, and the comment states the matching rule.
export const openMpExample = `
// Sum an array in parallel. The reduction clause is REQUIRED: without it,
// every thread would race on the shared variable ` + "`sum`" + `.
#include <omp.h>

double parallel_sum(const double *a, long n) {
  double sum = 0.0;
  #pragma omp parallel for reduction(+:sum)
  for (long i = 0; i < n; i++) {
    sum += a[i];
  }
  return sum;
}
`;

export const example = openMpExample;
```

## Sources / Citations

- Official spec: https://www.openmp.org/specifications/
- Maintainer / standards body: OpenMP Architecture Review Board
- Version: 6.1
