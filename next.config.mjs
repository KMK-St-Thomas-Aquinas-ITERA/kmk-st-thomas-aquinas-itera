/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Mengganti domains dengan remotePatterns (untuk mengatasi warning)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com", // Tambahkan ini
      },
    ],
  },
  // Pengaturan tambahan
  reactStrictMode: true,
};

export default nextConfig;
