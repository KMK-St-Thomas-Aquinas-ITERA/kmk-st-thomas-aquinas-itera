/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      // Mengganti domains dengan remotePatterns (untuk mengatasi warning)
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'storage.googleapis.com',
        },
      ],
    },
    // Pengaturan tambahan
    reactStrictMode: true,
  };
  
  export default nextConfig;