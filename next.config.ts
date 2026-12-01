import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  serverExternalPackages: ['@react-pdf/renderer'],
  images: {
    formats: ['image/webp'],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920],
  },
}

export default nextConfig
