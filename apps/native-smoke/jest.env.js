// Jest environment for the fixture: preserve jest-expo's React Native globals
// and export conditions, and load CanvasKit for react-native-skia's Jest
// setup (mirrors react-native-skia/jestEnv.js).
const path = require("node:path");
const NativeEnvironment = require("jest-expo/src/preset/nativeEnvironment");

const CanvasKitInit = require(
  require.resolve("canvaskit-wasm/bin/full/canvaskit", {
    paths: [path.dirname(require.resolve("react-native-skia/package.json"))],
  })
);

class SkiaNativeEnvironment extends NativeEnvironment {
  async setup() {
    await super.setup();
    this.global.CanvasKit = await CanvasKitInit({});
  }

  async teardown() {
    delete this.global.CanvasKit;
    await super.teardown();
  }
}

module.exports = SkiaNativeEnvironment;
