import { defineConfig } from "vite";

export default defineConfig({
  root: "embed/badge",
  logLevel: "info",
  build: { outDir: "../../out/embed-badge", emptyOutDir: true, lib: { entry: "main.js", formats: ["es"], fileName: "badge" } },
});
