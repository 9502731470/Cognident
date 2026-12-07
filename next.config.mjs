/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Images are served from /public with the same paths as the original
  // (e.g. /wp-content/uploads/...). No remote loaders needed.
  images: { unoptimized: true },
};

export default nextConfig;
