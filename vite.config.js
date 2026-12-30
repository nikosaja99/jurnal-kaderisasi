import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Base path menyesuaikan mode:
// - dev  : "/" (localhost:5173)
// - build: "/ojs/public/react/" (disajikan oleh OJS)
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/ojs/public/react/" : "/",
  plugins: [react(), tailwindcss()],
}));
