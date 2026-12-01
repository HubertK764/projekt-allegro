import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" sprawia, że build działa też na GitHub Pages (w podfolderze)
export default defineConfig({
  plugins: [react()],
  base: "./",
});
