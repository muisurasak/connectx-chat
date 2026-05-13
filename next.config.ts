import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // อนุญาต ConnectX CDN domains สำหรับ images
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.connect-x.tech' },
    ],
  },
}

export default nextConfig
