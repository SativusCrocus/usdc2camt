import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Local preview only. Payment activation requires verified server-side entitlements.
const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT ?? 3000);
const html = readFileSync(resolve(root, "index.html"), "utf8");
const server = createServer((req, res) => {
  const path = (req.url ?? "/").split("?")[0];
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Content-Security-Policy", "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src https://mainnet.base.org https://ethereum-rpc.publicnode.com https://arb1.arbitrum.io https://polygon-bor-rpc.publicnode.com; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET" && (path === "/" || path === "/index.html")) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); res.end(html); return;
  }
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method === "GET" && path === "/api/health") {
    res.writeHead(200); res.end(JSON.stringify({status:"ok",service:"usdc2camt-web",mode:"preview",stripeConfigured:false})); return;
  }
  if (req.method === "POST" && path === "/api/checkout") {
    res.writeHead(503); res.end(JSON.stringify({error:"Checkout disabled until server-side entitlements are implemented."})); return;
  }
  res.writeHead(404); res.end(JSON.stringify({error:"Not found"}));
});
server.listen(port, "127.0.0.1", () => console.log(`Treasury preview: http://127.0.0.1:${port}`));
