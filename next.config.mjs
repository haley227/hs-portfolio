// GITHUB_PAGES=true builds a static site into out/ for GitHub Pages (see .github/workflows/pages.yml).
// Without it, the site builds as a normal Next.js app (e.g. for Vercel).
const isGitHubPages = process.env.GITHUB_PAGES === 'true';

// A project site is served from https://<user>.github.io/<repo>/, so every path needs that prefix.
// The workflow sets PAGES_BASE_PATH; it is empty when a custom domain is configured.
const basePath = process.env.PAGES_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig =
  isGitHubPages ?
    {
      output: 'export',
      basePath,
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {
      // The site used to have separate pages and a blog. Send old links to the right section.
      // (Static hosting like GitHub Pages can't do server redirects, so these only apply off Pages.)
      async redirects() {
        return [
          { source: '/about', destination: '/#about', permanent: true },
          { source: '/portfolio', destination: '/#work', permanent: true },
          { source: '/contact', destination: '/#contact', permanent: true },
          { source: '/blog', destination: '/', permanent: true },
          { source: '/blog/:slug*', destination: '/', permanent: true },
        ];
      },
    };

export default nextConfig;
