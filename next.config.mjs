/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.detik.net.id" },
      { protocol: "https", hostname: "**.antaranews.com" },
      { protocol: "https", hostname: "**.kompas.com" },
      { protocol: "https", hostname: "**.cnnindonesia.com" },
      { protocol: "https", hostname: "**.cnbcindonesia.com" },
      { protocol: "https", hostname: "**.tempo.co" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
