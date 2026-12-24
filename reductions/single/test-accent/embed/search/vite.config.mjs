import { defineConfig } from "vite";

export default defineConfig({
  root: "embed/search",
  logLevel: "info",
  build: { outDir: "../../out/embed-search", emptyOutDir: true, lib: { entry: "main.js", formats: ["es"], fileName: "search" } },
});
