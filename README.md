# hs-portfolio

Personal site for Haley Smith. A single-page Next.js 14 (App Router) and Tailwind CSS site with light and dark themes.

## Editing content

All copy lives in [`app/content.ts`](app/content.ts): bio, focus areas, experience, projects and contact links. You shouldn't need to touch the components to update the site.

- Any string starting with `TODO` is a placeholder. It shows on the page with a dashed amber outline. List what's left with:

  ```bash
  pnpm todos
  ```

- In the hero headline, wrap a phrase in `*asterisks*` to set it in italic accent type.
- A job with more than one entry in `roles` shows the promotion path.
- To link a résumé, add the PDF to `public/` and set `site.resume`.
- Set `NEXT_PUBLIC_SITE_URL` to your custom domain so metadata, the sitemap and social previews use it. On Vercel it falls back to the production URL.

## Development

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build (also lints and type-checks)
```

## Structure

```
app/
  content.ts             ← all site copy
  layout.tsx             fonts, metadata, theme script
  page.tsx               section order
  components/
    Header.tsx, ThemeToggle.tsx, Section.tsx, Text.tsx, icons.tsx
    sections/            Hero, About, Focus, Experience, Work, Contact, Footer
  opengraph-image.tsx    social preview card
  icon.svg, sitemap.ts, robots.ts, not-found.tsx
```

The old `/about`, `/portfolio`, `/contact` and `/blog/*` URLs redirect to the matching section (see `next.config.mjs`).
