// Jest config for the standalone Expo fixture: RNTL renders components with
// jest-expo, and jest.env.js adds CanvasKit + the react-native-skia Jest
// setup (the package's own jestEnv.js/jestSetup.js pair) so chart canvases run
// in Node.
const path = require("node:path");

const rootDir = __dirname;
const packages = {
  native: require(path.join(rootDir, "../../packages/native/package.json")),
  charts: require(path.join(rootDir, "../../packages/charts/package.json")),
};

// Linked workspace packages only publish "import" conditions in their exports
// map; point Jest at their built ESM dist entries explicitly.
function workspaceModuleNameMapper() {
  const map = {};
  for (const [dir, pkg] of Object.entries(packages)) {
    for (const [subpath, target] of Object.entries(pkg.exports ?? {})) {
      const file = typeof target === "string" ? target : (target.import ?? target.default);
      if (!file || !file.endsWith(".js")) continue;
      const escapedName = pkg.name.replace("/", "\\/");
      const key =
        subpath === "."
          ? `^${escapedName}$`
          : `^${escapedName}/${subpath.replace(/^\.\//, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`;
      map[key] = `<rootDir>/../../packages/${dir}/${file.replace(/^\.\//, "")}`;
    }
  }
  return map;
}

/** @type {import('jest').Config} */
module.exports = {
  preset: "jest-expo",
  testEnvironment: "<rootDir>/jest.env.js",
  setupFiles: [require.resolve("react-native-skia/jestSetup.js")],
  testPathIgnorePatterns: ["/node_modules/", "/dist/"],
  moduleNameMapper: {
    ...workspaceModuleNameMapper(),
    // Linked workspace dist files live inside the monorepo root, where Node
    // resolution would find the root's React copy instead of the fixture's.
    // Pin React / React Native to the fixture so only one instance is loaded.
    "^react$": "<rootDir>/node_modules/react/index.js",
    "^react/(.*)$": "<rootDir>/node_modules/react/$1.js",
    "^react-native$": "<rootDir>/node_modules/react-native/index.js",
    // Resolve react-native-skia from the fixture for linked workspace packages
    // too (their dist resolves peers from the repo root otherwise, which would
    // bypass the jest.mock installed by react-native-skia/jestSetup.js).
    "^react-native-skia$": "<rootDir>/node_modules/react-native-skia/lib/module/index.js",
  },
};
