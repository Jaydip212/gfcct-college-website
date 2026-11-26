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
    // Legacy WordPress URLs from the current site, so existing links and
    // printed material keep working if this build ever replaces gfcct.in.
    return [
      // About cluster
      { source: "/about-institute", destination: "/about", permanent: true },
      { source: "/elementor-531", destination: "/about", permanent: true },
      { source: "/vision", destination: "/about#vision-mission", permanent: true },
      { source: "/mission", destination: "/about#vision-mission", permanent: true },
      { source: "/principal-message", destination: "/about#principal", permanent: true },
      { source: "/secretary-message", destination: "/about#trust", permanent: true },

      // Faculty
      { source: "/teaching-faculty", destination: "/faculty", permanent: true },
      { source: "/non-teaching-faculties", destination: "/faculty", permanent: true },

      // Quality assurance
      { source: "/iqac-committee", destination: "/naac-iqac#iqac", permanent: true },
      { source: "/academic-and-administrative-audit", destination: "/naac-iqac#documents", permanent: true },

      // Programme and department profiles
      { source: "/bca-profile", destination: "/departments/computer-application", permanent: true },
      { source: "/bsc-ecs-profile", destination: "/departments/entire-computer-science", permanent: true },
      { source: "/msc-cs-profile", destination: "/departments/computer-science", permanent: true },
      { source: "/bca-programme", destination: "/courses/bca", permanent: true },
      { source: "/bsc-ecs-programme", destination: "/courses/bsc-ecs", permanent: true },
      { source: "/msc-cs-programme", destination: "/courses/msc-cs", permanent: true },

      // Admissions
      { source: "/admission-policy", destination: "/admissions", permanent: true },
      { source: "/admission-2026-27", destination: "/admissions", permanent: true },
      { source: "/admission-committee", destination: "/admissions", permanent: true },

      // Academic resources
      { source: "/academic-calendar", destination: "/academics", permanent: true },
      { source: "/time-table", destination: "/academics", permanent: true },
      { source: "/curriculum", destination: "/academics", permanent: true },
      { source: "/internal-exam", destination: "/academics", permanent: true },

      // Placements
      { source: "/placement", destination: "/placements", permanent: true },

      // Student life
      { source: "/nss", destination: "/student-life", permanent: true },
      { source: "/sport", destination: "/student-life", permanent: true },
      { source: "/sports", destination: "/student-life", permanent: true },
      { source: "/cultural", destination: "/student-life", permanent: true },
      { source: "/library", destination: "/student-life", permanent: true },
      { source: "/alumni", destination: "/student-life", permanent: true },
      { source: "/competitive", destination: "/student-life", permanent: true },
      { source: "/addon", destination: "/student-life", permanent: true },
      { source: "/rd", destination: "/student-life", permanent: true },
      { source: "/elc", destination: "/student-life", permanent: true },
      { source: "/photo-gallery", destination: "/student-life", permanent: true },
    ];
  },
};

export default nextConfig;
