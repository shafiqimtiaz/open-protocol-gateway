// Cloudflare Workers entry. Reuses the same Hono app as the Node server
// (src/app.ts). MCP runs stateless here: one fresh WebStandard transport
// per request, no in-memory session state, so any isolate can answer.
import app from "./app.js";

export default {
  fetch: app.fetch,
};
