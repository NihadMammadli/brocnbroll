/**
 * A static export: `next build` writes the whole site to out/ and anything that
 * serves files can host it. The base path is empty at a domain root and
 * "/brocnbroll" for a GitHub Pages preview.
 */
const raw = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const basePath = raw === '/' ? '' : raw.replace(/\/+$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  reactStrictMode: true,
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  // two root layouts (one per language), so the 404 needs a file of its own
  experimental: { globalNotFound: true },
};

export default nextConfig;
