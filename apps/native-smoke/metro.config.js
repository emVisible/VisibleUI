// Minimal monorepo-aware Metro config for the smoke fixture.
// Linked workspace packages import peer dependencies (react, react-native,
// react-native-skia); pin resolution to the fixture's hoisted pnpm store so
// only one copy of React / React Native is bundled.
const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "../..");
const config = getDefaultConfig(projectRoot);

config.watchFolders = [workspaceRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, "node_modules"),
  path.resolve(projectRoot, "node_modules/.pnpm/node_modules"),
  path.resolve(workspaceRoot, "node_modules"),
];
config.resolver.disableHierarchicalLookup = true;

module.exports = config;
