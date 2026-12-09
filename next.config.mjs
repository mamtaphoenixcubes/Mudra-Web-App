
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  images: {
    unoptimized: true,
  },

  allowedDevOrigins: [
    '192.168.1.25',
    '192.168.1.17',
    '192.168.1.28',
    '192.168.1.2',
    'localhost',
  ],

  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
