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

/**
 * `vite preview` only falls back to the root `index.html` for unknown paths,
 * so nested prerendered routes such as `/components/button/index.html` (or
 * `/zh/components/button/index.html`) were served the English overview page.
 * Resolve extension-less paths to their prerendered directory index, serve the
 * locale-aware 404 page with a 404 status for missing routes, and leave real
 * assets / files (including `llms/**`) to Vite's static middleware.
 * Mirrors clean-URL hosting such as Vercel / a static server configured with
 * directory indexes.
 */
function cleanUrlPreviewMiddleware(distDir: string) {
  const base = resolve(distDir);
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      next();
      return;
    }
    let url: URL;
    let pathname: string;
    try {
      url = new URL(req.url ?? "/", "http://localhost");
      pathname = decodeURIComponent(url.pathname);
    } catch {
      next();
      return;
    }
    if (pathname === "/" || pathname.endsWith("/")) {
      next();
      return;
    }
    const lastSegment = pathname.split("/").pop() ?? "";
    if (lastSegment.includes(".")) {
      next();
      return;
    }
    const relativePath = pathname.replace(/^\/+/, "");
    const indexFile = resolve(base, relativePath, "index.html");
    if (indexFile.startsWith(base + sep) && existsSync(indexFile)) {
      req.url = `/${relativePath}/index.html${url.search}`;
      next();
      return;
    }
    const htmlFile = resolve(base, `${relativePath}.html`);
    if (htmlFile.startsWith(base + sep) && existsSync(htmlFile)) {
      req.url = `/${relativePath}.html${url.search}`;
      next();
      return;
    }
    const isZh = pathname === "/zh" || pathname.startsWith("/zh/");
    const notFoundFile = resolve(base, isZh ? "zh/404.html" : "404.html");
    if (existsSync(notFoundFile)) {
      const stats = statSync(notFoundFile);
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Content-Length", stats.size);
      if (req.method === "HEAD") {
        res.end();
        return;
      }
      createReadStream(notFoundFile).pipe(res);
      return;
    }
    next();
  };
}

function cleanUrlPreviewPlugin(): Plugin {
  return {
    name: "visible-ui-clean-url-preview",
    configurePreviewServer(server) {
      server.middlewares.use(cleanUrlPreviewMiddleware(resolve(import.meta.dirname, "dist")));
    },
  };
}

export default defineConfig({
  plugins: [react(), llmsUtf8Plugin(), cleanUrlPreviewPlugin()],
  server: { port: 4173, strictPort: true },
  preview: { port: 4173, strictPort: true },
  // The docs showcase ships Base UI overlays in a shared chunk (~160 kB gzip);
  // pages themselves are route-split, so allow a slightly higher warning line.
  build: { outDir: "dist", chunkSizeWarningLimit: 700 },
});
