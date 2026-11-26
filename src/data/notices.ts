import type { Notice } from "@/types/content";

/**
 * Notices mirror the "Important Notices" block on the current homepage.
 * Titles are kept close to the published wording; dates were not published,
 * so none are shown rather than guessed.
 */
export const notices: Notice[] = [
  {
    id: "n-01",
    category: "Admission",
    title: "B.Sc. (ECS) first-year programme registration link",
    href: "https://gfcct.in/admission-2026-27/",
    external: true,
  },
  {
    id: "n-02",
    category: "Admission",
    title: "BCA first-year programme registration link",
    href: "https://gfcct.in/admission-2026-27/",
    external: true,
  },
  {
    id: "n-03",
    category: "Admission",
    title: "List of documents to be submitted at the time of admission",
    href: "https://gfcct.in/admission-2026-27/",
    external: true,
  },
  {
    id: "n-04",
    category: "Scholarship",
    title: "Scholarship guidelines and rules",
    href: "https://gfcct.in/",
    external: true,
  },
  {
    id: "n-05",
    category: "Academic",
    title: "Lectures commenced for B.Sc. (ECS) II–III and BCA II–III",
  },
  {
    id: "n-06",
    category: "Examination",
    title: "Punyashlok Ahilyadevi Holkar Solapur University examination",
    href: "https://gfcct.in/",
    external: true,
  },
  {
    id: "n-07",
    category: "Placement",
    title: "Congratulations to Sandhya Ghadge, Tejswini Kawade, Gauri Suryawani and Shivani Jadhav",
  },
  {
    id: "n-08",
    category: "Recruitment",
    title: "Recruitment notification (Bindu Niyamavali)",
    href: "https://gfcct.in/",
    external: true,
  },
];

export const noticeCategories = [
  "Admission",
  "Scholarship",
  "Academic",
  "Examination",
  "Placement",
  "Recruitment",
] as const;
