import type { Department } from "@/types/content";

/**
 * Department descriptions are paraphrased from each department's published
 * profile page on gfcct.in. HOD names and qualifications are as published.
 */
export const departments: Department[] = [
  {
    id: "dept-ca",
    slug: "computer-application",
    name: "Department of Computer Application",
    shortName: "Computer Application",
    programmeSlugs: ["bca"],
    hod: { name: "Prof. Balasaheb J. Kshirsagar", qualification: "MCA, SET" },
    introduction:
      "The department teaches computer applications with an emphasis on building working software. Its curriculum moves from programming fundamentals to software development, database management, web applications and mobile computing, with lab work running alongside theory.",
    focusAreas: [
      "Programming languages",
      "Application and software development",
      "Database management",
      "Web and mobile computing",
    ],
    facilities: [
      "Computer laboratories for scheduled practical batches",
      "Project work guided by department faculty",
      "Access to the college library and e-resources",
    ],
    activities: [
      "Real-world project work and internships",
      "Department-level technical guidance",
      "Participation in college technical events",
    ],
  },
  {
    id: "dept-ecs",
    slug: "entire-computer-science",
    name: "Department of Entire Computer Science",
    shortName: "Entire Computer Science",
    programmeSlugs: ["bsc-ecs"],
    hod: { name: "Prof. Sanjay S. Salunkhe", qualification: "MCA, PhD (pursuing)" },
    introduction:
      "A science-stream department covering the breadth of computing: data structures and algorithms, software engineering, databases, artificial intelligence and cybersecurity. Teaching is reinforced through hands-on projects and real-world applications.",
    focusAreas: [
      "Data structures and algorithms",
      "Software engineering",
      "Artificial intelligence",
      "Cybersecurity",
    ],
    facilities: [
      "Dedicated computer laboratories",
      "Project and practical sessions",
      "Library and e-resource access",
    ],
    activities: [
      "Hackathons and coding competitions",
      "Student projects and presentations",
      "Technical workshops",
    ],
  },
  {
    id: "dept-cs",
    slug: "computer-science",
    name: "Department of Computer Science",
    shortName: "Computer Science",
    programmeSlugs: ["msc-cs"],
    hod: { name: "Dr. Tulshiram B. Pisal", qualification: "PhD" },
    introduction:
      "The postgraduate department offers advanced coursework in machine learning, data mining, distributed systems, cloud computing and software architecture. Students are encouraged to pursue independent investigation alongside taught modules.",
    focusAreas: [
      "Machine learning and data mining",
      "Distributed systems and cloud computing",
      "Software architecture",
      "Research methodology",
    ],
    facilities: [
      "Postgraduate computing laboratory",
      "Dissertation and research guidance",
      "Library and journal access",
    ],
    activities: [
      "Research seminars and presentations",
      "Dissertation work",
      "Industry and academic interaction",
    ],
  },
];
