---
id: "opentelemetry"
name: "OpenTelemetry (OTel)"
version: "1.30.0"
domain: "observability"
status: "stable"
intents:
  - "tracing"
  - "metrics"
  - "logging"
  - "observability"
  - "distributed-tracing"
official_spec_url: "https://opentelemetry.io/docs/specs/otel/"
schema_url: "https://opentelemetry.io/docs/specs/otlp/"
validator_cli: "npx @opentelemetry/api --help"
must_rules:
  - "MUST propagate W3C Trace Context (traceparent/tracestate) across every service boundary."
  - "MUST emit traces, metrics, and logs through the OpenTelemetry SDK and export via OTLP, not a vendor-specific agent."
  - "MUST use semantic conventions for span, metric, and attribute names (e.g. http.request.method, service.name)."
  - "MUST record errors on spans with status ERROR and include exception details."
must_not_rules:
  - "MUST NOT invent custom trace headers or a proprietary logging format."
  - "MUST NOT log secrets, tokens, or PII in spans, metrics, or log attributes."
  - "MUST NOT create a span per log line or per trivial function call."
  - "MUST NOT sample by dropping errors; error spans must always be kept."
---

# OpenTelemetry (OTel)

The vendor-neutral standard for traces, metrics, and logs — instrument once, export anywhere via OTLP.

```ts
import { trace, metrics } from "@opentelemetry/api";

// Canonical skeleton: one tracer/meter per module, W3C context propagates automatically.
const tracer = trace.getTracer("my-service", "1.0.0");
const meter = metrics.getMeter("my-service", "1.0.0");
const requestCounter = meter.createCounter("http.server.requests", {
  description: "Total HTTP requests",
});

export async function handleRequest(method: string, route: string) {
  return tracer.startActiveSpan(`${method} ${route}`, async (span) => {
    try {
      span.setAttribute("http.request.method", method);
      span.setAttribute("http.route", route);
      requestCounter.add(1, { "http.request.method": method });
      return { ok: true };
    } catch (err) {
      span.recordException(err as Error);
      span.setStatus({ code: 2, message: (err as Error).message }); // ERROR
      throw err;
    } finally {
      span.end();
    }
  });
}
```

## Sources / Citations

- Official spec: https://opentelemetry.io/docs/specs/otel/
- Maintainer / standards body: CNCF
- Version: 1.30.0
