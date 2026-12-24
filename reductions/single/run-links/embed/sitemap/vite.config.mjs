import { defineConfig } from "vite";

export default defineConfig({
  root: "embed/sitemap",
  logLevel: "info",
  build: { outDir: "../../out/embed-sitemap", emptyOutDir: true, lib: { entry: "main.js", formats: ["es"], fileName: "sitemap" } },
});
