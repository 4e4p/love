import { defineConfig } from "vite";

export default defineConfig({
  // This project is published at https://4e4p.github.io/love/
  base: "/love/",
  server: { host: true },
  build: { target: "es2022" }
});
