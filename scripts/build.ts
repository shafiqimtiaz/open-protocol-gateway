import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { buildLlmsFullTxt, buildLlmsTxt, contractFor, loadProtocols, projectRoot } from "../src/protocol.js";

const root = projectRoot();
const all = loadProtocols();
mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist", "protocols.json"), JSON.stringify(all.map(contractFor), null, 2) + "\n");
writeFileSync(join(root, "dist", "llms.txt"), buildLlmsTxt(all));
writeFileSync(join(root, "dist", "llms-full.txt"), buildLlmsFullTxt(all));
console.log(`Built dist/protocols.json + dist/llms.txt + dist/llms-full.txt (${all.length} protocols, validated with Zod)`);
