import type { ImageAsset, SocialLink, Stat } from "@/types/content";

/**
 * Single source of truth for institutional facts.
 * Everything here is taken from the college's published website (gfcct.in)
 * and is intentionally conservative — no invented rankings or statistics.
 */
export const site = {
  name: "Greenfingers College of Computer and Technology",
  shortName: "GFCCT",
  legalName:
    "Shri Shivparvati Sarvajanik Vikas Trust's Greenfingers College of Computer and Technology",
  trustName: "Shri Shivparvati Sarvajanik Vikas Trust",
  location: "Akluj, Maharashtra",
  establishedYear: 2007,
  establishedLabel: "2 July 2007",
  affiliation: "Punyashlok Ahilyadevi Holkar Solapur University, Solapur",
  accreditation: "NAAC Accredited — B Grade",
  certification: "ISO 21001:2018 Certified",
  approval: "AICTE approved",
  dteCode: "16227",
  tagline: "Computer education for rural India's next generation",
  description:
    "Greenfingers College of Computer and Technology (GFCCT), Akluj offers BCA, B.Sc. (ECS) and M.Sc. (Computer Science) programmes affiliated to Punyashlok Ahilyadevi Holkar Solapur University.",
  address: {
    line1: "Shivratna Knowledge City, Shivamrut Road",
    line2: "Yashwantnagar, Akluj",
    district: "Solapur",
    state: "Maharashtra",
    pin: "413118",
    full: "Shivratna Knowledge City, Shivamrut Road, Yashwantnagar, Akluj, Tal. Malshiras, Dist. Solapur, Maharashtra 413118",
  },
  phone: "02185-223225",
  phoneHref: "tel:+912185223225",
  email: "gfc_akluj@yahoo.com",
  emailHref: "mailto:gfc_akluj@yahoo.com",
  admissionsEmail: "gfc_akluj@yahoo.com",
  officialWebsite: "https://gfcct.in",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Greenfingers%20College%20of%20Computer%20and%20Technology%2C%20Akluj&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Greenfingers+College+of+Computer+and+Technology+Akluj",
} as const;

export const stats: Stat[] = [
  { value: "2007", label: "Founded in Akluj" },
  { value: "3", label: "Computer programmes" },
  { value: "300", label: "Sanctioned first-year seats" },
  { value: "36", label: "Faculty members" },
];

export const campusHero: ImageAsset = {
  src: "/images/campus-hero.jpg",
  alt: "A classroom at GFCCT, Akluj, with rows of blue desks and a projector screen",
  caption: "Teaching space, GFCCT Akluj",
};

export const campusExterior: ImageAsset = {
  src: "/images/campus-exterior.jpg",
  alt: "Students gathered in front of the college building at Shivratna Knowledge City, Akluj",
  caption: "Shivratna Knowledge City campus, Akluj",
};

export const campusLibrary: ImageAsset = {
  src: "/images/life-library.jpg",
  alt: "Library shelving and reading collection at the GFCCT campus",
  caption: "Library and reading room, GFCCT",
};

export const principalPortrait: ImageAsset = {
  src: "/images/principal.jpg",
  alt: "Portrait of Prof. Dr. Subhash Shinde, Principal of GFCCT",
};

/** Social profiles are intentionally omitted until the college confirms official handles. */
export const socialLinks: SocialLink[] = [];

export const officialLinks = [
  { label: "Punyashlok Ahilyadevi Holkar Solapur University", href: "https://su.digitaluniversity.ac/" },
  { label: "NAAC", href: "https://www.naac.gov.in/" },
  { label: "AICTE", href: "https://www.aicte-india.org/" },
  { label: "Maharashtra DBT Scholarship", href: "https://mahadbt.maharashtra.gov.in/" },
  { label: "NPTEL", href: "https://nptel.ac.in/" },
  { label: "SWAYAM", href: "https://swayam.gov.in/" },
];
