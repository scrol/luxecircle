/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/admin/properties", destination: "/admin/projects", permanent: false },
      { source: "/admin/properties/:path*", destination: "/admin/projects", permanent: false },
      { source: "/projects/sagrados", destination: "/projects/chapora-river", permanent: true },
      { source: "/projects/sagrados/:path*", destination: "/projects/chapora-river/:path*", permanent: true },
    ]
  },
}

export default nextConfig
