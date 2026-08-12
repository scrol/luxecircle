/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ]
  },
  async redirects() {
    return [
      { source: "/admin/properties", destination: "/admin/projects", permanent: false },
      { source: "/admin/properties/:path*", destination: "/admin/projects", permanent: false },
      { source: "/projects/sagrados", destination: "/projects/chapora-river", permanent: true },
      { source: "/projects/sagrados/:path*", destination: "/projects/chapora-river/:path*", permanent: true },
      { source: "/properties", destination: "/listings", permanent: true },
      { source: "/properties/:path*", destination: "/listings", permanent: true },
    ]
  },
}

export default nextConfig
