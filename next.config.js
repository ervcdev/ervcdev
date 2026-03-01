/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'github-readme-stats.vercel.app' },
      { protocol: 'https', hostname: 'img.shields.io' },
      { protocol: 'https', hostname: 'komarev.com' },
      { protocol: 'https', hostname: 'media.giphy.com' },
    ],
  },
}

module.exports = nextConfig
