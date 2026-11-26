import type { Course } from "@/types/content";

/**
 * Programme data is transcribed from the college's published programme pages.
 * Intake numbers are sanctioned first-year seats, not enrolments.
 */
export const courses: Course[] = [
  {
    id: "bca",
    slug: "bca",
    name: "Bachelor of Computer Application",
    shortName: "BCA",
    level: "undergraduate",
    levelLabel: "Undergraduate",
    departmentSlug: "computer-application",
    departmentName: "Department of Computer Application",
    duration: "3 years · 6 semesters",
    durationYears: 3,
    intake: 120,
    eligibility: "Any 12th pass student — Arts, Commerce, Science or MCVC stream",
    overview:
      "A three-year application-focused degree for students who want to build software rather than only study it. The department's teaching combines programming fundamentals with databases, web and mobile application development, supported by practical lab work.",
    learningAreas: [
      "Programming languages",
      "Software development",
      "Database management",
      "Web applications",
      "Mobile computing",
      "Problem solving through projects",
    ],
    careerPaths: [
      "Software developer",
      "Web application developer",
      "Database administrator",
      "IT support and systems roles",
      "Postgraduate study in computer science",
    ],
    affiliation: "Punyashlok Ahilyadevi Holkar Solapur University, Solapur",
    sourceUrl: "https://gfcct.in/bca-programme/",
  },
  {
    id: "bsc-ecs",
    slug: "bsc-ecs",
    name: "B.Sc. (Entire Computer Science)",
    shortName: "B.Sc. (ECS)",
    level: "undergraduate",
    levelLabel: "Undergraduate",
    departmentSlug: "entire-computer-science",
    departmentName: "Department of Entire Computer Science",
    duration: "3 years · 6 semesters",
    durationYears: 3,
    intake: 160,
    eligibility: "12th pass student — Science stream",
    overview:
      "A science degree covering the foundations of computing: data structures and algorithms, software engineering, databases, artificial intelligence and cybersecurity. The department pairs theory with hands-on projects, hackathons and competitions.",
    learningAreas: [
      "Data structures and algorithms",
      "Software engineering",
      "Database management",
      "Artificial intelligence",
      "Cybersecurity",
      "Programming languages",
    ],
    careerPaths: [
      "Software engineer",
      "Data and analytics roles",
      "Cybersecurity associate",
      "Application developer",
      "M.Sc. (Computer Science) and other postgraduate study",
    ],
    affiliation: "Punyashlok Ahilyadevi Holkar Solapur University, Solapur",
    sourceUrl: "https://gfcct.in/bsc-ecs-programme/",
  },
  {
    id: "msc-cs",
    slug: "msc-cs",
    name: "M.Sc. (Computer Science)",
    shortName: "M.Sc. (CS)",
    level: "postgraduate",
    levelLabel: "Postgraduate",
    departmentSlug: "computer-science",
    departmentName: "Department of Computer Science",
    duration: "2 years · 4 semesters",
    durationYears: 2,
    intake: 20,
    eligibility: "BCA or B.Sc. (ECS) undergraduate degree completed",
    overview:
      "An advanced programme for graduates who want depth in computing theory and practice. Coursework covers machine learning, data mining, distributed systems, cloud computing and software architecture, with an emphasis on research and independent investigation.",
    learningAreas: [
      "Machine learning",
      "Data mining",
      "Distributed systems",
      "Cloud computing",
      "Software architecture",
      "Research and dissertation work",
    ],
    careerPaths: [
      "Software architect",
      "Data scientist / ML practitioner",
      "Research and teaching",
      "Systems and cloud engineering",
      "Doctoral study",
    ],
    affiliation: "Punyashlok Ahilyadevi Holkar Solapur University, Solapur",
    sourceUrl: "https://gfcct.in/msc-cs-programme/",
  },
];

export const programmeLevels = [
  { value: "undergraduate", label: "Undergraduate" },
  { value: "postgraduate", label: "Postgraduate" },
] as const;
