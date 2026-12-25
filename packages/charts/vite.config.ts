import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: {
        core: "src/core.ts",
        web: "src/web.tsx",
        native: "src/native.tsx",
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
      cssFileName: "visible-ui-charts",
    },
    rollupOptions: {
      external: (id) => {
        // Token values are generated into the chart bundles so published
        // renderers have no runtime dependency on TS source.
        if (id === "@visible-ui/tokens" || id.startsWith("@visible-ui/tokens/")) return false;
        return (
          /^react($|\/)/.test(id) ||
          /^react-dom($|\/)/.test(id) ||
          /^react-native($|\/)/.test(id) ||
          /^react-native-skia($|\/)?/.test(id) ||
          /^react-native-reanimated($|\/)?/.test(id) ||
          /^react-native-gesture-handler($|\/)?/.test(id) ||
          /^@visible-ui\//.test(id)
        );
      },
    },
    sourcemap: true,
    minify: true,
  },
});
