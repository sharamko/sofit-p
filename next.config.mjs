/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: '127.0.0.1',
      },
      {
        hostname: 'localhost',
      },
      {
        hostname: 'admin.annasofitness.com',
      },
      {
        hostname: 'sofit-back.onrender.com',
      },
    ],
    deviceSizes: [2560],
    imageSizes: [],
  },
};

export default nextConfig;
