const path = require("node:path");

if (process.platform === "win32") {
  try {
    require("@next/swc-win32-x64-msvc");
  } catch {
    process.env.NEXT_TEST_WASM_DIR = path.dirname(
      require.resolve("@next/swc-wasm-nodejs"),
    );
  }
}

module.exports = {
  devIndicators: false,
};
