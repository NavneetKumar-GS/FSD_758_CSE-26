import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In local development, /api requests are forwarded to the Express
// server running on port 3000.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
