/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "saipos-estatico.s3.amazonaws.com",
      },
    ],
  },
  /* config options here */
};

export default nextConfig;
