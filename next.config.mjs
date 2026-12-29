/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    // Old duplicate pages
    return [
      { source: '/app/blog', destination: '/blog', permanent: true },
      { source: '/app/rescue', destination: '/rescue', permanent: true },
    ]
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
