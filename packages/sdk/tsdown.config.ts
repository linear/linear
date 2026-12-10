import { readFileSync } from "node:fs";
import { defineConfig } from "tsdown";

const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")) as { version: string };

/** Build-time constants, shared with vitest so tests run against the same values as the bundle */
export const define = { __LINEAR_SDK_VERSION__: JSON.stringify(version) };

export default defineConfig({
  format: ["esm"],
  sourcemap: false,
  // Declaration maps reference source files that are not included in the package.
  dts: { sourcemap: false },
  define,
});
