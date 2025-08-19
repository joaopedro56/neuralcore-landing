/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true // útil se usar imagens locais sem otimização no Vercel
  }
}

module.exports = nextConfig
