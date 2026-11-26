import type { MetadataRoute } from "next";

import { courses } from "@/data/courses";
import { departments } from "@/data/departments";
import { news } from "@/data/news";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/academics", priority: 0.9 },
    { path: "/courses", priority: 0.9 },
    { path: "/departments", priority: 0.7 },
    { path: "/faculty", priority: 0.6 },
    { path: "/admissions", priority: 0.95 },
    { path: "/placements", priority: 0.7 },
    { path: "/student-life", priority: 0.6 },
    { path: "/news", priority: 0.7 },
    { path: "/naac-iqac", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route.priority,
    })),
    ...courses.map((course) => ({
      url: `${siteUrl}/courses/${course.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    ...departments.map((department) => ({
      url: `${siteUrl}/departments/${department.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...news.map((item) => ({
      url: `${siteUrl}/news/${item.slug}`,
      lastModified: new Date(item.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
