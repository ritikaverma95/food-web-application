import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target:
          "https://www.swiggy.com/dapi/restaurants/list/v5?lat=29.69230&lng=76.98600&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
})