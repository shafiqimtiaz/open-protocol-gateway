import { serve } from "@hono/node-server";
import app from "./app.js";

const PORT = Number(process.env.PORT ?? 8787);

if (import.meta.url === `file://${process.argv[1]}`) {
  serve({ fetch: app.fetch, port: PORT }, () => {
    console.log(`Open Protocol Gateway listening on http://localhost:${PORT}`);
  });
}

export default app;
export { app };
