// Serve the repo root so the examples/*.html pages can load ../dist-browser.
// Usage: node scripts/serve-examples.mjs   (then open http://localhost:8090/examples/umd.html)
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = process.cwd();
const port = Number(process.env.PORT || 8090);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".map": "application/json; charset=utf-8",
};

http
  .createServer(async (req, res) => {
    try {
      let pathname = decodeURIComponent(new URL(req.url, "http://x").pathname);
      if (pathname === "/") pathname = "/examples/umd.html";
      const file = normalize(join(root, pathname));
      if (!file.startsWith(root)) return res.writeHead(403).end("forbidden");
      await stat(file);
      const body = await readFile(file);
      res.writeHead(200, {
        "content-type": types[extname(file).toLowerCase()] || "application/octet-stream",
        "cache-control": "no-store",
        "access-control-allow-origin": "*",
      });
      res.end(body);
    } catch {
      res.writeHead(404, { "content-type": "text/plain" }).end("not found: " + req.url);
    }
  })
  .listen(port, () => console.log("examples on http://localhost:" + port));
