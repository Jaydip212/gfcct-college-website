/**
 * Domain types shared by the demo (static data) and the future backend.
 *
 * Demo phase: every record lives in `src/data/*` and is read through
 * `src/lib/content/*`, which exposes async accessors. When the database
 * phase begins, only those accessors change (e.g. to Supabase queries) —
 * pages and components keep working against these interfaces.
 */

export type ProgrammeLevel = "undergraduate" | "postgraduate";

export interface Course {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  level: ProgrammeLevel;
  levelLabel: string;
  departmentSlug: string;
  departmentName: string;
  duration: string;
  durationYears: number;
  intake: number;
  eligibility: string;
  overview: string;
  learningAreas: string[];
  careerPaths: string[];
  affiliation: string;
  sourceUrl?: string;
}

export interface Department {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  programmeSlugs: string[];
  hod: {
    name: string;
    qualification: string;
  };
  introduction: string;
  focusAreas: string[];
  facilities: string[];
  activities: string[];
  image?: ImageAsset;
}

export interface FacultyMember {
  id: string;
  name: string;
  honorific: string;
  designation: string;
  departmentSlug: string;
  departmentName: string;
  qualification?: string;
  profileUrl?: string;
}

export type NewsCategory =
  | "Campus Life"
  | "Events"
  | "Sports"
  | "NSS"
  | "Academic";

export interface NewsItem {
  slug: string;
  title: string;
  date: string; // ISO date
  category: NewsCategory;
  excerpt: string;
  body: string[];
  image?: ImageAsset;
  sourceUrl?: string;
  archived?: boolean;
}

export interface EventItem {
  slug: string;
  title: string;
  date: string; // ISO date
  category: NewsCategory;
  description: string;
  sourceUrl?: string;
}

export type NoticeCategory =
  | "Admission"
  | "Scholarship"
  | "Academic"
  | "Examination"
  | "Placement"
  | "Recruitment";

export interface Notice {
  id: string;
  category: NoticeCategory;
  title: string;
  href?: string;
  external?: boolean;
  note?: string;
}

export interface PlacementRecord {
  year: string;
  label: string;
  href: string;
}

export interface PlacementCommitteeMember {
  name: string;
  role: string;
}

export interface IQACMember {
  name: string;
  designation: string;
  role: string;
}

export interface AdmissionStep {
  step: number;
  title: string;
  description: string;
}

export interface AdmissionDocument {
  title: string;
  note?: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  caption?: string;
}

export interface AdmissionEnquiry {
  fullName: string;
  email: string;
  phone: string;
  courseInterest: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof AdmissionEnquiry, string>>;

export interface SocialLink {
  label: string;
  href: string;
}
