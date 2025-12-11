/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com', // Fixes your specific error
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // Good to add this too for standard Unsplash images
      },
    ],
  },
};

export default nextConfig;