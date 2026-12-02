import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import photoCatalog from "./scripts/photoCatalog.ts";

export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/portfolio/" : "/",
  build: { outDir: "dist/portfolio" },
  plugins: [react(), tailwindcss(), photoCatalog()],
}));
