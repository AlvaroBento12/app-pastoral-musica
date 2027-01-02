import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/app/",
  plugins: [vue()],
  server: {
    host: true,
    proxy: { "/api": process.env.API_URL ?? "http://localhost:8000" },
  },
});
