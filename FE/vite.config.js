import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import dotenv from "dotenv";

import { dirname, resolve as pathResolve } from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// * Load env variables
dotenv.config({ path: pathResolve(__dirname, "./.env") });

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // eslint-disable-next-line no-undef
    port: parseInt(process.env.CLIENT_PORT) || 3000, // Default: 3000, NOT 5173
    open: true,
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});
