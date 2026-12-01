import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/portfolio/",
  build: { outDir: "dist/portfolio" },
  plugins: [react(), tailwindcss()],
});
