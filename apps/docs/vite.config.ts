import { createReadStream, existsSync, statSync } from "node:fs";
import { resolve, sep } from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Browser-opened `.txt` / `.md` files need an explicit UTF-8 charset; without
 * it static servers send `text/plain` and Chinese copy renders as mojibake.
 * Mirrors the production headers in `vercel.json`.
 */
function llmsUtf8Middleware(root: string) {
  const base = resolve(root);
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      next();
      return;
    }
    const rawPath = (req.url ?? "").split("?")[0];
    let pathname: string;
    try {
      pathname = decodeURIComponent(rawPath);
    } catch {
      next();
      return;
    }
    const isIndex = pathname === "/llms.txt" || pathname === "/zh/llms.txt";
    const isPage = /^\/(?:zh\/)?llms\/[A-Za-z0-9_./-]+\.md$/.test(pathname);
    if (!isIndex && !isPage) {
      next();
      return;
    }
    const file = resolve(base, pathname.replace(/^\/+/, ""));
    if (!file.startsWith(base + sep) || !existsSync(file)) {
      next();
      return;
    }
    const stats = statSync(file);
    res.statusCode = 200;
    res.setHeader("Content-Type", isPage ? "text/markdown; charset=utf-8" : "text/plain; charset=utf-8");
    res.setHeader("Content-Length", stats.size);
    res.setHeader("Cache-Control", "no-cache");
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    createReadStream(file).pipe(res);
  };
}

function llmsUtf8Plugin(): Plugin {
  return {
    name: "visible-ui-llms-utf8",
    configureServer(server) {
      server.middlewares.use(llmsUtf8Middleware(resolve(import.meta.dirname, "public")));
    },
    configurePreviewServer(server) {
      server.middlewares.use(llmsUtf8Middleware(resolve(import.meta.dirname, "dist")));
    },
  };
}

export default defineConfig({
  plugins: [react(), llmsUtf8Plugin()],
  server: { port: 4173, strictPort: true },
  preview: { port: 4173, strictPort: true },
  // The docs showcase ships Base UI overlays in a shared chunk (~160 kB gzip);
  // pages themselves are route-split, so allow a slightly higher warning line.
  build: { outDir: "dist", chunkSizeWarningLimit: 700 },
});
