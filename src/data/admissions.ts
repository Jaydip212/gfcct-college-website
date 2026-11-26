import type {
  AdmissionDocument,
  AdmissionStep,
  PlacementCommitteeMember,
  PlacementRecord,
} from "@/types/content";

/**
 * Admissions content. The process outline reflects the published admission
 * policy and the 2026-27 admission page (university registration + MHT-CET
 * for BCA). Exact dates are announced by the college each cycle and are not
 * reproduced here to avoid stale information.
 */
export const admissionSteps: AdmissionStep[] = [
  {
    step: 1,
    title: "Check eligibility for your programme",
    description:
      "BCA accepts any 12th pass student from Arts, Commerce, Science or MCVC. B.Sc. (ECS) requires the Science stream. M.Sc. (CS) requires a completed BCA or B.Sc. (ECS) degree.",
  },
  {
    step: 2,
    title: "Complete university registration",
    description:
      "Register on the Punyashlok Ahilyadevi Holkar Solapur University portal, and complete MHT-CET registration for BCA as notified in the current admission circular.",
  },
  {
    step: 3,
    title: "Submit the college admission form",
    description:
      "Submit the admission form at the college office with your documents. The admission committee reviews applications against the sanctioned intake and reservation policy.",
  },
  {
    step: 4,
    title: "Confirm your seat",
    description:
      "On selection, complete fee payment and document verification at the office. Keep the receipt and your university registration number for reporting.",
  },
];

/**
 * Indicative checklist only — the official list is published by the college
 * with the admission notification for each academic year.
 */
export const admissionDocuments: AdmissionDocument[] = [
  { title: "10th and 12th standard mark sheets", note: "Original and two photocopies" },
  { title: "School / college leaving certificate" },
  { title: "Solapur University registration confirmation" },
  { title: "MHT-CET scorecard", note: "BCA applicants, as applicable" },
  { title: "Caste certificate and validity", note: "If claiming a reserved category" },
  { title: "Domicile certificate", note: "If applicable" },
  { title: "Aadhaar card and recent passport photographs" },
  { title: "Migration certificate", note: "For students from outside the university" },
];

export const admissionHighlights = [
  "Admissions open for the 2026–27 academic year",
  "Sanctioned intake: BCA 120 · B.Sc. (ECS) 160 · M.Sc. (CS) 20",
  "Reservation policy as per Government of Maharashtra norms",
  "Scholarship guidance available through the college office",
];

export const placementRecords: PlacementRecord[] = [
  { year: "2022–23", label: "List of students placed", href: "https://gfcct.in/wp-content/uploads/2023/10/2022-2023OL.pdf" },
  { year: "2021–22", label: "List of students placed", href: "https://gfcct.in/wp-content/uploads/2023/10/2021-2022OL.pdf" },
  { year: "2020–21", label: "List of students placed", href: "https://gfcct.in/wp-content/uploads/2023/10/2020-2021OL.pdf" },
  { year: "2019–20", label: "List of students placed", href: "https://gfcct.in/wp-content/uploads/2023/10/2019-2020OL.pdf" },
  { year: "2018–19", label: "List of students placed", href: "https://gfcct.in/wp-content/uploads/2023/10/2018-2019OL.pdf" },
];

export const placementCommittee: PlacementCommitteeMember[] = [
  { name: "Dr. Mahesh B. Dhembare", role: "Chairman" },
  { name: "Mr. Anil S. Londhe", role: "Member" },
  { name: "Mr. Sanjay S. Salunkhe", role: "Member" },
  { name: "Mr. Vijayanandan R. Kumbhar", role: "Member" },
  { name: "Mr. Abhijeet M. Doshi", role: "Member" },
  { name: "Mrs. Dhanashri A. Hatolkar", role: "Member" },
  { name: "Mr. Amol B. Shinde", role: "Member" },
  { name: "Miss. Monika M. Aakade", role: "Member" },
  { name: "Mr. Balasaheb J. Kshirsagar", role: "Co-ordinator" },
];

export const placementSupport = [
  {
    title: "Placement committee",
    description:
      "A faculty committee coordinates campus recruitment, student readiness and communication with visiting employers.",
  },
  {
    title: "Interview preparation",
    description:
      "Students are guided through résumé building, aptitude practice and mock interviews before recruitment drives.",
  },
  {
    title: "Industry interaction",
    description:
      "Guest sessions and technical talks connect students with working professionals from the IT industry.",
  },
  {
    title: "Higher study guidance",
    description:
      "Students continuing to postgraduate study receive guidance on entrance requirements and applications.",
  },
];
