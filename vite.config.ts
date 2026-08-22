import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "127.0.0.1",
    port: 3000,
  },
  base: "/",
  build: {
    // ThreeUI 着色器组件内嵌 Three.js 运行时，单个懒加载 chunk 超过 500KB 属预期
    chunkSizeWarningLimit: 600,
  },
});
