import { defineConfig } from "vite";

// The generated theme is inlined into dist so the package has no runtime
// dependency beyond the generated values themselves.
export default defineConfig({
  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: "index",
    },
    sourcemap: true,
    minify: false,
  },
});
