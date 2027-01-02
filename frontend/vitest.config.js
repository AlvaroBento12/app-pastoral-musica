import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.js";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      coverage: {
        provider: "v8",
        include: ["src/**/*.{js,vue}"],
        exclude: ["src/main.js"],
        reporter: ["text-summary", "text", "html", "json-summary"],
        thresholds: { lines: 70 },
      },
    },
  }),
);
