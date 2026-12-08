import fs from 'node:fs';
import path from 'node:path';
import type { NextConfig } from 'next';

/**
 * Static export for GitHub Pages.
 *
 * NEXT_PUBLIC_BASE_PATH is only needed when the site is served from a
 * sub-path (a project site such as /portfolio-v2). The user site
 * techalamgirhossain.github.io is served from the root, so it stays empty.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/**
 * Engineering Notes (the /insights/ routes) are only built once at least one
 * published article exists in content/insights/. Route files for that section
 * are named page.insights.tsx: they only count as pages when this extension is
 * enabled, so an empty section is never published.
 */
function hasPublishedInsights(): boolean {
  const dir = path.join(process.cwd(), 'content', 'insights');
  if (!fs.existsSync(dir)) return false;
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.mdx') && !file.startsWith('_'))
    .some((file) => {
      const source = fs.readFileSync(path.join(dir, file), 'utf8');
      const frontMatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      return !/^draft:\s*true\s*$/m.test(frontMatter);
    });
}

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  pageExtensions: hasPublishedInsights() ? ['insights.tsx', 'tsx', 'ts'] : ['tsx', 'ts'],
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_NOINDEX: process.env.NEXT_PUBLIC_NOINDEX ?? '' },
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
