import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import photoCatalog from "./scripts/photoCatalog.ts";

export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/portfolio/" : "/",
  build: { outDir: "dist/portfolio" },
  plugins: [
    react(),
    tailwindcss(),
    photoCatalog(),
    {
      name: "social-image-origin",
      transformIndexHtml(html) {
        const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
        return host
          ? html.replace('content="/portfolio/portfolio-preview.png"', `content="https://${host}/portfolio/portfolio-preview.png"`)
          : html;
      },
    },
  ],
}));
