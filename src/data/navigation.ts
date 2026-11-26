import type { NavLink } from "@/types/content";

export const primaryNav: NavLink[] = [
  { label: "Academics", href: "/academics", description: "Programmes, departments and course details" },
  { label: "Admissions", href: "/admissions", description: "Process, eligibility and enquiries" },
  { label: "About Us", href: "/about", description: "Vision, mission and leadership" },
  { label: "Campus Life", href: "/student-life", description: "NSS, sports, culture and clubs" },
  { label: "News & Events", href: "/news", description: "Announcements and campus activity" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Study",
    links: [
      { label: "All programmes", href: "/courses" },
      { label: "BCA", href: "/courses/bca" },
      { label: "B.Sc. (ECS)", href: "/courses/bsc-ecs" },
      { label: "M.Sc. (Computer Science)", href: "/courses/msc-cs" },
      { label: "Departments", href: "/departments" },
      { label: "Faculty directory", href: "/faculty" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "Admission process", href: "/admissions#process" },
      { label: "Eligibility", href: "/admissions#eligibility" },
      { label: "Documents", href: "/admissions#documents" },
      { label: "Enquiry form", href: "/admissions#enquiry" },
      { label: "Fee & policy (official)", href: "https://gfcct.in/admission-policy/" },
    ],
  },
  {
    title: "College",
    links: [
      { label: "About GFCCT", href: "/about" },
      { label: "Principal's message", href: "/about#principal" },
      { label: "Placements", href: "/placements" },
      { label: "Student life", href: "/student-life" },
      { label: "NAAC & IQAC", href: "/naac-iqac" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
