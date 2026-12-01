# Siddharth Chhatbar’s portfolio

A developer portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Development

Use Node.js 24 or newer and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm lint` to check the code and `pnpm build` to create the production site in `dist/portfolio/`.
Use `pnpm preview` and open `/portfolio/` to view the production build locally.

Vercel publishes `dist/` and redirects `/` to `/portfolio`.

The site links directly to work samples, contact details, and the résumé.
The theme starts with the visitor’s system preference and remembers their choice of Catppuccin Latte or Mocha.
