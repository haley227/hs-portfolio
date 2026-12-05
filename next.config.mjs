/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site used to have separate pages and a blog. Send old links to the right section.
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
