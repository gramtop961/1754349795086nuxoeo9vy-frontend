/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    serverActions: true,
  },
  env: {
    PORT: '3022'
  }
};

module.exports = nextConfig; 