import { readdirSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const componentEntries = Object.fromEntries(
  readdirSync(new URL("./src/components", import.meta.url))
    .filter((file) => file.endsWith(".tsx"))
    .sort()
    .map((file) => [file.replace(/\.tsx$/, ""), `src/components/${file}`]),
);

const localeEntries = Object.fromEntries(
  readdirSync(new URL("./src/locales", import.meta.url))
    .filter((file) => file.endsWith(".ts"))
    .sort()
    .map((file) => [`locale/${file.replace(/\.ts$/, "")}`, `src/locales/${file}`]),
);

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: { index: "src/entry.ts", provider: "src/provider.tsx", ...componentEntries, ...localeEntries },
      formats: ["es"],
      fileName: (_format, entryName) =>
        entryName === "index"
          ? "index.js"
          : entryName === "provider"
            ? "provider.js"
            : entryName.startsWith("locale/")
              ? `${entryName}.js`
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
