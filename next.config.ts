import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // All imagery is served locally from /public during the demo phase.
    // Add remotePatterns here when the college media library is connected.
    formats: ["image/webp"],
  },
  async redirects() {
    // Legacy WordPress-style URLs from the current site, so existing
    // links keep working if this build ever replaces the live site.
    return [
      { source: "/about-institute", destination: "/about", permanent: true },
      { source: "/vision", destination: "/about#vision-mission", permanent: true },
      { source: "/mission", destination: "/about#vision-mission", permanent: true },
      { source: "/principal-message", destination: "/about#principal", permanent: true },
      { source: "/teaching-faculty", destination: "/faculty", permanent: true },
      { source: "/iqac-committee", destination: "/naac-iqac#iqac", permanent: true },
      { source: "/bca-profile", destination: "/departments/computer-application", permanent: true },
      { source: "/bsc-ecs-profile", destination: "/departments/entire-computer-science", permanent: true },
      { source: "/msc-cs-profile", destination: "/departments/computer-science", permanent: true },
    ];
  },
};

export default nextConfig;
