/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Standalone output keeps the Docker image small and backend-free.
  output: "standalone",
  images: {
    // All imagery is generated locally into /public/static, so no remote loader is needed.
    unoptimized: true,
  },
};

export default nextConfig;
