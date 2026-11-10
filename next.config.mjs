/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  allowedDevOrigins: ['192.168.29.127'],
  partialPrefetching: true,
};

export default nextConfig;
