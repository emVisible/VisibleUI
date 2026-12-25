import { readdirSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const componentEntries = Object.fromEntries(
  readdirSync(new URL("./src/components", import.meta.url))
    .filter((file) => file.endsWith(".tsx") && !file.startsWith("_"))
    .sort()
    .map((file) => [file.replace(/\.tsx$/, ""), `src/components/${file}`])
);

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: { index: "src/index.ts", theme: "src/theme.tsx", ...componentEntries },
      formats: ["es"],
      fileName: (_format, entryName) =>
        entryName === "index"
          ? "index.js"
          : entryName === "theme"
            ? "theme.js"
            : `components/${entryName}.js`,
    },
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^react-native($|\/)/],
    },
    sourcemap: true,
    minify: true,
  },
});
