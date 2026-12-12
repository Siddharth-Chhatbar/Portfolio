# Siddharth Chhatbar’s portfolio

A developer portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Development

Use Node.js 24 or newer and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm lint` to check the code and `pnpm build` to create the production site in `dist/portfolio/`.
Open `/portfolio/` or `/photography` in the development server.

Vercel publishes `dist/` and redirects `/` to `/portfolio`.

The site links directly to work samples, contact details, and the résumé.
The theme starts with the visitor’s system preference and remembers their choice of Catppuccin Latte or Mocha.

## Adding photos

Drop JPEG, PNG, WebP, or AVIF files into `public/photos/`. The gallery adds them after the curated collection in natural filename order. Wide panoramas get their own row, and other photos are paired when possible. Use descriptive filenames because the gallery uses them as fallback alt text.

The development page reloads when a photo is added or removed. For a deployed site, rebuild and redeploy to publish the updated gallery.

## Viewing and sharing photos

Open a photo and copy the browser URL to share it. Curated photos use stable links such as `/photography?photo=dscf1329`. Added photos use their filename, so renaming a file changes its link.

Use the arrow keys or swipe to browse. Double-click, double-tap, pinch or press Z to zoom. Escape returns to the gallery.

The information panel shows a description and image dimensions. For added photos, the catalog also reads available EXIF fields for month, year, camera, lens and exposure. It excludes GPS from the panel. Files in `public/photos/` are served unchanged, so remove sensitive metadata from the files themselves before publishing.
