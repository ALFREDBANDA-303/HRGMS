/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Unoptimized avoids server-side image fetch failures in restricted/offline environments.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
  },
};

export default nextConfig;
