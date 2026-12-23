import { readdirSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const componentEntries = Object.fromEntries(
  readdirSync(new URL("./src/components", import.meta.url))
    .filter((file) => file.endsWith(".tsx"))
    .sort()
    .map((file) => [file.replace(/\.tsx$/, ""), `src/components/${file}`]),
);

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: { index: "src/entry.ts", provider: "src/provider.tsx", ...componentEntries },
      formats: ["es"],
      fileName: (_format, entryName) =>
        entryName === "index"
          ? "index.js"
          : entryName === "provider"
            ? "provider.js"
            : `components/${entryName}.js`,
      cssFileName: "visible-ui",
    },
    rollupOptions: {
      external: [
        /^react($|\/)/,
        /^react-dom($|\/)/,
        /^@base-ui\/react($|\/)/,
        /^@visible-ui\//,
      ],
    },
    sourcemap: true,
    minify: true,
  },
});
