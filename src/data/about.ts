import { principalPortrait, site } from "@/data/site";
import type { Stat } from "@/types/content";

/**
 * Institutional narrative. Vision and mission are reproduced from the
 * college's published statements; the Principal's message is condensed
 * from the published page and should be replaced with the Principal's
 * final approved text before launch.
 */
export const vision =
  "Empowering computer innovators, shaping technological sustainability in rural India.";

export const visionBody =
  "The vision of Greenfingers College of Computer and Technology, Yashwantnagar, Akluj is focused on enhancing skills and providing value-based computer education to meet global demands in the field of computer science.";

export const mission =
  "To cultivate a generation of skilled, socially responsible and innovative computer professionals who are equipped to meet the evolving demands of the technology industry while embracing ethical values and sustainability.";

export const missionPoints = [
  {
    title: "Quality computer education",
    description:
      "Deliver education that is technically sound, current and relevant to the industry.",
  },
  {
    title: "Practical, hands-on learning",
    description:
      "Strengthen psychomotor skills so that knowledge is applied, not only examined.",
  },
  {
    title: "Communication and confidence",
    description:
      "Build a positive attitude and the communication skills needed for professional life.",
  },
  {
    title: "Team spirit and enterprise",
    description:
      "Encourage collaborative work and an entrepreneurial approach to problem solving.",
  },
  {
    title: "Societal and ethical responsibility",
    description:
      "Create awareness of responsibilities towards society, with ethical standards in practice.",
  },
  {
    title: "Readiness for the profession",
    description:
      "Prepare graduates to work as competent programmers and administrators in the computer industry.",
  },
  {
    title: "Lifelong learning",
    description:
      "Encourage higher study and continued learning beyond the degree.",
  },
];

export const principalMessage = {
  name: "Prof. Dr. Subhash Shinde",
  role: "Principal",
  portrait: principalPortrait,
  paragraphs: [
    "It gives me great pleasure to welcome you to Greenfingers College of Computer and Technology, Akluj. Our college began in July 2007 as a small initiative within the Shivratna Knowledge City campus, and has grown into a place where students from Akluj and the surrounding villages come to build careers in computing.",
    "We offer BCA, B.Sc. (ECS) and M.Sc. (Computer Science) — a bouquet of programmes that takes a learner from the first year of an undergraduate degree through to postgraduate specialisation. Our task is not only to teach technology but to help each student define the purpose of their own education.",
    "Education prepares a pupil for life. We therefore work on self-awareness, self-discipline and self-management alongside the syllabus, and we are grateful to our management, faculty, parents and students for the trust they place in this institution.",
  ],
  sourceUrl: "https://gfcct.in/principal-message/",
} as const;

export const history = [
  "Greenfingers College of Computer and Technology was founded on 2 July 2007 by Shri Shivparvati Sarvajanik Vikas Trust, the educational trust built on the cooperative movement led by Sahakar Maharshi Late Shri Shankarrao Mohite-Patil.",
  "The college sits within Shivratna Knowledge City at Yashwantnagar, Akluj — a campus that grew from a rural taluka into an education hub for southern Maharashtra.",
  "From a single undergraduate programme, GFCCT now runs three computer programmes across three departments, affiliated to Punyashlok Ahilyadevi Holkar Solapur University and approved by AICTE.",
];

export const trustMessage = {
  name: "Hon. Dhairyasheel Mohite-Patil",
  role: "Chairman, College Development Committee",
  body: "The seed of Greenfingers College of Computer and Technology was sown on 2 July 2007 with a clear proposition: that Akluj should reach the heights of excellence in computer and technology education relevant to the IT industry. Under the trust's guidance, the campus continues to develop to meet global standards in information technology.",
  sourceUrl: "https://gfcct.in/secretary-message/",
} as const;

export const quickFacts: Stat[] = [
  { value: "2007", label: "Year founded" },
  { value: "3", label: "Departments" },
  { value: "300", label: "Sanctioned seats" },
  { value: "36", label: "Teaching faculty" },
];

export const whyGfcct = [
  {
    title: "A computer-only academic focus",
    description:
      "Every programme on campus is in computing — application development, computer science and postgraduate specialisation — so teaching, labs and mentoring point in one direction.",
  },
  {
    title: "Teaching built around practicals",
    description:
      "Programming, databases and web development are taught with scheduled lab work and project submissions rather than theory alone.",
  },
  {
    title: "Faculty who know the region",
    description:
      "A 36-member teaching team, many of them from the Akluj belt, works with first-generation learners and understands the preparation students need.",
  },
  {
    title: "A campus within Shivratna Knowledge City",
    description:
      "The college sits inside an established education campus at Yashwantnagar, with library, sports ground and hostel provision around it.",
  },
];

export const institutionalValues = [
  "Value-based education",
  "Ethical and responsible conduct",
  "Inclusion of rural and first-generation learners",
  "Sustainability in technology practice",
  "Service to the surrounding community",
];

export const collegeName = site.name;
