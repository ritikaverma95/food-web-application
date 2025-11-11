import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Laravel backend API (menus)
      "/api/v1": {
        target: "http://localhost:8000", // your Laravel backend
        changeOrigin: true,
      },

      // Swiggy restaurant list (optional)
      "/api/restaurants": {
        target: "https://www.swiggy.com",
        changeOrigin: true,
        rewrite: (path) =>
          path.replace(/^\/api\/restaurants/, "/dapi/restaurants/list/v5"),
      },
    },
  },
});
