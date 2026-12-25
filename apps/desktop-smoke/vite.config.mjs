import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

const reactRoot = resolve(import.meta.dirname, "node_modules");

// Builds the renderer loaded by Electron from ../dist/index.html.
// Workspace packages are imported from their built dist entries so this
// fixture tests the published ESM output, not TypeScript source.
export default defineConfig({
  root: resolve(import.meta.dirname, "renderer"),
  base: "./",
  plugins: [react()],
  resolve: {
    // Force one React instance across the fixture and the built workspace packages.
    dedupe: ["react", "react-dom"],
    alias: {
      react: resolve(reactRoot, "react"),
      "react-dom": resolve(reactRoot, "react-dom"),
    },
  },
  build: {
    outDir: resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    target: "chrome130",
    sourcemap: false,
  },
});
