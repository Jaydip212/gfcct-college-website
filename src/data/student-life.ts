import type { ImageAsset } from "@/types/content";

export interface CampusActivity {
  title: string;
  description: string;
  href: string;
  external: boolean;
  image?: ImageAsset;
  tag: string;
}

/**
 * Co-curricular and support activity as published on the college site.
 * Links point to the existing official pages during the demo phase.
 */
export const campusActivities: CampusActivity[] = [
  {
    title: "National Service Scheme",
    description:
      "NSS volunteers run community camps, awareness drives and extension work in and around Akluj through the academic year.",
    href: "https://gfcct.in/nss/",
    external: true,
    image: {
      src: "/images/life-nss.jpg",
      alt: "GFCCT NSS volunteers taking part in a community activity",
    },
    tag: "Service",
  },
  {
    title: "Sports",
    description:
      "Volleyball, athletics and indoor games are played through the season, with students representing the college in university events.",
    href: "https://gfcct.in/sport/",
    external: true,
    image: {
      src: "/images/life-sports.jpg",
      alt: "Students playing volleyball on the college ground",
    },
    tag: "Sport",
  },
  {
    title: "Cultural programmes",
    description:
      "The cultural calendar brings dance, drama and music onto campus for national days and the annual programme.",
    href: "https://gfcct.in/cultural/",
    external: true,
    image: {
      src: "/images/life-cultural.jpg",
      alt: "Students performing on stage at a GFCCT cultural programme",
    },
    tag: "Culture",
  },
  {
    title: "Library and reading room",
    description:
      "A departmental library with reference collection, journals and access to e-resources including NDLI and NPTEL.",
    href: "https://gfcct.in/library/",
    external: true,
    image: {
      src: "/images/life-library.jpg",
      alt: "Library shelving at the GFCCT campus",
    },
    tag: "Study",
  },
];

export const campusLifeHighlights = [
  {
    title: "Competitive exam guidance",
    description: "Sessions and study support for MPSC, banking and other competitive examinations.",
    href: "https://gfcct.in/competitive/",
  },
  {
    title: "Add-on and skill courses",
    description: "Short skill-development courses alongside the degree, including SWAYAM/NPTEL offerings.",
    href: "https://gfcct.in/addon/",
  },
  {
    title: "Research and development",
    description: "Student and faculty project work, seminars and departmental research activity.",
    href: "https://gfcct.in/rd/",
  },
  {
    title: "Electoral Literacy Club",
    description: "Civic education and voter awareness activity run with the Electoral Literacy Club.",
    href: "https://gfcct.in/elc/",
  },
  {
    title: "Alumni association",
    description: "A registered alumni network connecting graduating students with former students.",
    href: "https://gfcct.in/alumni/",
  },
  {
    title: "Photo gallery",
    description: "Photographs from campus events, sports and cultural programmes.",
    href: "https://gfcct.in/photo-gallery/",
  },
];
