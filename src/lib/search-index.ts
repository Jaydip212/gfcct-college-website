import { courses } from "@/data/courses";
import { departments } from "@/data/departments";
import { faculty } from "@/data/faculty";
import { news } from "@/data/news";
import { notices } from "@/data/notices";

export interface SearchEntry {
  title: string;
  description: string;
  href: string;
  group: "Programme" | "Department" | "Faculty" | "News" | "Notice" | "Page";
  keywords: string;
}

const staticPages: SearchEntry[] = [
  {
    title: "Admissions 2026–27",
    description: "Process, eligibility, documents and the enquiry form.",
    href: "/admissions",
    group: "Page",
    keywords: "admission apply form eligibility documents fees",
  },
  {
    title: "Academics",
    description: "Undergraduate and postgraduate programmes at GFCCT.",
    href: "/academics",
    group: "Page",
    keywords: "programmes courses degree academics syllabus",
  },
  {
    title: "About GFCCT",
    description: "History, vision, mission and leadership of the college.",
    href: "/about",
    group: "Page",
    keywords: "about history vision mission principal trust",
  },
  {
    title: "Placements",
    description: "Placement records, committee and student support.",
    href: "/placements",
    group: "Page",
    keywords: "placement job recruitment career company",
  },
  {
    title: "Student life",
    description: "NSS, sports, cultural programmes and campus clubs.",
    href: "/student-life",
    group: "Page",
    keywords: "campus life sports cultural nss library clubs",
  },
  {
    title: "NAAC & IQAC",
    description: "Accreditation status, IQAC composition and quality documents.",
    href: "/naac-iqac",
    group: "Page",
    keywords: "naac iqac accreditation grade aqar criterion quality",
  },
  {
    title: "Contact",
    description: "Address, phone, email and map for the Akluj campus.",
    href: "/contact",
    group: "Page",
    keywords: "contact address phone email map akluj solapur",
  },
];

export const searchIndex: SearchEntry[] = [
  ...courses.map<SearchEntry>((course) => ({
    title: `${course.shortName} — ${course.name}`,
    description: `${course.levelLabel} · ${course.duration} · Intake ${course.intake}`,
    href: `/courses/${course.slug}`,
    group: "Programme",
    keywords: `${course.name} ${course.shortName} ${course.eligibility} ${course.departmentName}`,
  })),
  ...departments.map<SearchEntry>((department) => ({
    title: department.name,
    description: `Head of Department: ${department.hod.name}`,
    href: `/departments/${department.slug}`,
    group: "Department",
    keywords: `${department.shortName} ${department.focusAreas.join(" ")}`,
  })),
  ...faculty.map<SearchEntry>((member) => ({
    title: `${member.honorific} ${member.name}`,
    description: `${member.designation} · ${member.departmentName}`,
    href: "/faculty",
    group: "Faculty",
    keywords: `${member.departmentName} ${member.designation}`,
  })),
  ...news.map<SearchEntry>((item) => ({
    title: item.title,
    description: `${item.category} · ${new Date(item.date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })}`,
    href: `/news/${item.slug}`,
    group: "News",
    keywords: `${item.category} ${item.excerpt}`,
  })),
  ...notices.map<SearchEntry>((notice) => ({
    title: notice.title,
    description: `${notice.category} notice`,
    href: notice.href ?? "/news",
    group: "Notice",
    keywords: `${notice.category} notice announcement`,
  })),
  ...staticPages,
];
