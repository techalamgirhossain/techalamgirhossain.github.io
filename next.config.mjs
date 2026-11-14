/** @type {import('next').NextConfig} */
// Set NEXT_PUBLIC_BASE_PATH (e.g. "/portfolio") only when the site is served
// from a sub-path, such as a GitHub Pages project site.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
