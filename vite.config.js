/// <reference types="vitest" />

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import svgr from 'vite-plugin-svgr'
import pkg from "./package.json" with { type: "json" };

export default defineConfig({
  plugins: [react(), svgr()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  base: "./",
  test: {
    globals: true,
  },
  build: {
    sourcemap: true
  }
});


