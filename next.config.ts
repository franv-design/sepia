import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/sepia", destination: "/", permanent: true },
      { source: "/demo/chat", destination: "/demo", permanent: true },
    ]
  },
}

export default nextConfig
