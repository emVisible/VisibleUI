import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 4173, strictPort: true },
  preview: { port: 4173, strictPort: true },
  // The docs showcase ships Base UI overlays in a shared chunk (~160 kB gzip);
  // pages themselves are route-split, so allow a slightly higher warning line.
  build: { outDir: "dist", chunkSizeWarningLimit: 700 },
});
