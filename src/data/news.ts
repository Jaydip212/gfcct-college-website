import type { EventItem, NewsItem } from "@/types/content";

/**
 * The current site publishes campus activity as WordPress posts. These items
 * are the dated entries available in the public archive; each keeps a link to
 * its original page. Nothing here is generated or back-dated.
 */
export const news: NewsItem[] = [
  {
    slug: "yoga-day-celebration",
    title: "Yoga Day celebration on campus",
    date: "2023-07-24",
    category: "Campus Life",
    excerpt:
      "Students and staff marked International Yoga Day with a guided session on the college grounds.",
    body: [
      "GFCCT marked International Yoga Day with a campus session attended by students and teaching staff.",
      "The programme was organised as part of the college's regular co-curricular calendar, alongside NSS and sports activity.",
    ],
    image: {
      src: "/images/life-cultural.jpg",
      alt: "Students performing on stage during a cultural programme at GFCCT",
    },
    sourceUrl: "https://gfcct.in/yoga-day-celebration/",
  },
  {
    slug: "nss-special-camp",
    title: "NSS special camp in the community",
    date: "2023-07-24",
    category: "NSS",
    excerpt:
      "The National Service Scheme unit held its special camp, with students working on community activities around Akluj.",
    body: [
      "The college NSS unit conducted its special camp with student volunteers working in the surrounding community.",
      "NSS activity at GFCCT runs through the academic year alongside cultural, sports and extension programmes.",
    ],
    image: {
      src: "/images/life-nss.jpg",
      alt: "NSS volunteers from GFCCT at a community activity in Akluj",
    },
    sourceUrl: "https://gfcct.in/nss-special-camp/",
  },
  {
    slug: "g20-theme",
    title: "G20 theme activities at the college",
    date: "2023-09-14",
    category: "Events",
    excerpt:
      "The campus took up the G20 theme with student-led activities and awareness sessions.",
    body: [
      "GFCCT organised activities around India's G20 presidency, giving students a platform to engage with the theme through presentations and group work.",
    ],
    sourceUrl: "https://gfcct.in/g20-theme/",
  },
  {
    slug: "sports-2023",
    title: "Sports activity across the campus",
    date: "2023-10-05",
    category: "Sports",
    excerpt:
      "Inter-class and inter-college sports bring students onto the ground through the season.",
    body: [
      "Sports remain a regular part of campus life at GFCCT, with volleyball, athletics and indoor games played through the year.",
      "The college publishes sports activity and results as part of its campus updates.",
    ],
    image: {
      src: "/images/life-sports.jpg",
      alt: "Students playing volleyball on the GFCCT campus ground",
    },
    sourceUrl: "https://gfcct.in/sports/",
  },
];

export const recentEvents: EventItem[] = [
  {
    slug: "yoga-day",
    title: "International Yoga Day",
    date: "2023-07-24",
    category: "Campus Life",
    description: "A campus-wide yoga session for students and staff.",
    sourceUrl: "https://gfcct.in/yoga-day-celebration/",
  },
  {
    slug: "nss-camp",
    title: "NSS Special Camp",
    date: "2023-07-24",
    category: "NSS",
    description: "Community work and extension activity led by NSS volunteers.",
    sourceUrl: "https://gfcct.in/nss-special-camp/",
  },
  {
    slug: "g20-theme",
    title: "G20 Theme Programme",
    date: "2023-09-14",
    category: "Events",
    description: "Student presentations and activities around the G20 theme.",
    sourceUrl: "https://gfcct.in/g20-theme/",
  },
  {
    slug: "sports-season",
    title: "Sports Season",
    date: "2023-10-05",
    category: "Sports",
    description: "Volleyball, athletics and indoor games across classes.",
    sourceUrl: "https://gfcct.in/sports/",
  },
];
