import { readFileSync } from "node:fs";
import { defineConfig } from "tsdown";

const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")) as { version: string };

export default defineConfig({
  format: ["esm"],
  sourcemap: false,
  // Declaration maps reference source files that are not included in the package.
  dts: { sourcemap: false },
  define: { __LINEAR_SDK_VERSION__: JSON.stringify(version) },
});
