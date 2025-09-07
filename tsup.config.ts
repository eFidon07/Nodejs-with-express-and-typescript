import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  outDir: "dist",
  format: ["esm"],
  target: "es2020",
  sourcemap: true,
  clean: true,
  dts: false,
  esbuildOptions(options) {
    options.outExtension = { ".js": ".js" };
  },
});
