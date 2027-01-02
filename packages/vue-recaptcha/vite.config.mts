import Vue from "@vitejs/plugin-vue";

import { defineConfig } from "vite";
// oxlint-disable-next-line import/no-empty-named-blocks, unicorn/require-module-specifiers
import type {} from "vitest/config";

export default defineConfig({
  plugins: [Vue()],
  test: {
    alias: {
      "#imports": new URL("./src/__tests__/stubs/nuxt-imports.ts", import.meta.url).pathname,
    },
    exclude: ["playwright/**", "docs/**", "**/node_modules/**", "dist/**"],
    environment: "happy-dom",
    typecheck: {
      enabled: true,
      checker: "vue-tsc",
      ignoreSourceErrors: true,
    },
  },
});
