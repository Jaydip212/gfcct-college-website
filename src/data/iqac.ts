import type { IQACMember } from "@/types/content";

/**
 * IQAC composition as published on gfcct.in/iqac-committee.
 * Roles are reproduced exactly as printed; verify current membership with
 * the college before the site goes live.
 */
export const iqacMembers: IQACMember[] = [
  { name: "Prof. Dr. Mahesh B. Dhembare", designation: "In-Charge Principal", role: "Chairman" },
  { name: "Hon. Dhairyasheel R. Mohite-Patil", designation: "Management Representative", role: "Member" },
  { name: "Mr. Sanjay S. Rakle", designation: "Industry Representative", role: "Member" },
  { name: "Prof. Dr. Vishwanath M. Avad", designation: "Local Community Representative", role: "Member" },
  { name: "Prof. Dr. Tulshiram B. Pisal", designation: "Teaching Staff", role: "Member" },
  { name: "Prof. Sanjay S. Salunkhe", designation: "Teaching Staff", role: "Member" },
  { name: "Prof. Samel R. Keche", designation: "Teaching Staff", role: "Member" },
  { name: "Prof. Balasaheb J. Kshirsagar", designation: "Teaching Staff", role: "Member" },
  { name: "Prof. Ganesh C. Waghmode", designation: "Teaching Staff", role: "Member" },
  { name: "Prof. Vijayanandan R. Kumbhar", designation: "Teaching Staff", role: "Member" },
  { name: "Prof. Dhanashri A. Hatolkar", designation: "Teaching Staff", role: "Member" },
  { name: "Mr. Sachin Narsale", designation: "Alumni Representative", role: "Member" },
  { name: "Mr. Dilip R. Shinde", designation: "Library Representative", role: "Member" },
  { name: "Mr. Navnath A. Jadhav", designation: "Non-Teaching Staff", role: "Member" },
  { name: "Mr. Shahid F. Shaikh", designation: "Student Representative", role: "Member" },
  { name: "Prof. Yedaba S. Thorat", designation: "Teaching Staff", role: "Assistant Coordinator" },
  { name: "Prof. Anil S. Londhe", designation: "Teaching Staff", role: "Coordinator" },
];

export const accreditationFacts = [
  { label: "Accreditation", value: "NAAC Accredited — B Grade" },
  { label: "Certification", value: "ISO 21001:2018" },
  { label: "Approval", value: "AICTE approved" },
  { label: "DTE Code", value: "16227" },
  { label: "Affiliated to", value: "Punyashlok Ahilyadevi Holkar Solapur University" },
  { label: "Established", value: "2007" },
];

/**
 * Public quality-assurance documents on the college site. The demo links
 * visitors to the published pages instead of copying documents into this
 * repository, which keeps private or large files out of the codebase.
 */
export const naacDocuments = [
  { title: "IQAC committee", href: "https://gfcct.in/iqac-committee/" },
  { title: "Criterion 1 — Curricular aspects", href: "https://gfcct.in/criterion-1/" },
  { title: "Criterion 2 — Teaching, learning and evaluation", href: "https://gfcct.in/criterion-2/" },
  { title: "Criterion 3 — Research, innovations and extension", href: "https://gfcct.in/criterion-3/" },
  { title: "Criterion 4 — Infrastructure and learning resources", href: "https://gfcct.in/criterion-4/" },
  { title: "Criterion 5 — Student support and progression", href: "https://gfcct.in/criterion-5/" },
  { title: "Criterion 6 — Governance, leadership and management", href: "https://gfcct.in/criterion-6/" },
  { title: "Criterion 7 — Institutional values and best practices", href: "https://gfcct.in/criterion-7/" },
  { title: "DVV extended profile", href: "https://gfcct.in/dvv-extended-profile/" },
  { title: "Academic and administrative audit", href: "https://gfcct.in/academic-and-administrative-audit/" },
];

export const qualityCommittees = [
  {
    title: "IQAC",
    description:
      "Internal Quality Assurance Cell, chaired by the head of the institution, plans and monitors quality initiatives across departments.",
    href: "https://gfcct.in/iqac-committee/",
  },
  {
    title: "Grievance Redressal Cell",
    description:
      "Receives and resolves student and staff grievances through a documented process.",
    href: "https://gfcct.in/grc/",
  },
  {
    title: "Anti-Ragging Cell",
    description:
      "Monitors and acts on ragging complaints in line with UGC regulations.",
    href: "https://gfcct.in/",
  },
  {
    title: "Internal Complaints Committee",
    description:
      "Handles complaints of sexual harassment under the POSH Act, 2013.",
    href: "https://gfcct.in/",
  },
];
