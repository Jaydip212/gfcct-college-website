import { admissionDocuments, admissionSteps, placementCommittee, placementRecords } from "@/data/admissions";
import { courses } from "@/data/courses";
import { departments } from "@/data/departments";
import { faculty } from "@/data/faculty";
import { iqacMembers, naacDocuments } from "@/data/iqac";
import { news, recentEvents } from "@/data/news";
import { notices } from "@/data/notices";
import type {
  AdmissionDocument,
  AdmissionStep,
  Course,
  Department,
  EventItem,
  FacultyMember,
  IQACMember,
  NewsItem,
  Notice,
  PlacementCommitteeMember,
  PlacementRecord,
} from "@/types/content";

/**
 * Content access layer.
 *
 * Demo phase: reads from static, typed data modules.
 * Backend phase: replace these function bodies with Supabase queries — the
 * signatures and return types are what the UI depends on, so no page or
 * component has to change. Keep the same shape when adding pagination.
 */

export async function getCourses(): Promise<Course[]> {
  return courses;
}

export async function getCourseBySlug(slug: string): Promise<Course | undefined> {
  return courses.find((course) => course.slug === slug);
}

export async function getDepartments(): Promise<Department[]> {
  return departments;
}

export async function getDepartmentBySlug(slug: string): Promise<Department | undefined> {
  return departments.find((department) => department.slug === slug);
}

export async function getFaculty(): Promise<FacultyMember[]> {
  return faculty;
}

export async function getFacultyByDepartment(departmentSlug: string): Promise<FacultyMember[]> {
  return faculty.filter((member) => member.departmentSlug === departmentSlug);
}

export async function getNews(): Promise<NewsItem[]> {
  return [...news].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getNewsBySlug(slug: string): Promise<NewsItem | undefined> {
  return news.find((item) => item.slug === slug);
}

export async function getEvents(): Promise<EventItem[]> {
  return [...recentEvents].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getNotices(): Promise<Notice[]> {
  return notices;
}

export async function getAdmissionSteps(): Promise<AdmissionStep[]> {
  return admissionSteps;
}

export async function getAdmissionDocuments(): Promise<AdmissionDocument[]> {
  return admissionDocuments;
}

export async function getPlacementRecords(): Promise<PlacementRecord[]> {
  return placementRecords;
}

export async function getPlacementCommittee(): Promise<PlacementCommitteeMember[]> {
  return placementCommittee;
}

export async function getIqacMembers(): Promise<IQACMember[]> {
  return iqacMembers;
}

export async function getNaacDocuments() {
  return naacDocuments;
}
