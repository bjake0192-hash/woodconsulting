import type { MetadataRoute } from "next";
import { getSortedPostsData } from "@/lib/blog";

const baseUrl = "https://riskwood.co.uk";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/accreditations`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/calculator`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/company/success-stories`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/industries`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/news`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/solutions/cyber-essentials`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // Commercial service pages
    { url: `${baseUrl}/iso-9001-consultants`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/iso-14001-consultants`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/iso-45001-consultants`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/iso-27001-consultants`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/chas-accreditation`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/safecontractor-accreditation`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/constructionline-accreditation`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/constructionline-gold`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/managed-accreditations`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/iso-internal-audits`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/compliance-gap-analysis`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/compliance-documentation`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/ongoing-compliance-support`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // Industry pages
    { url: `${baseUrl}/iso-certification-construction`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/iso-certification-electrical-contractors`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/iso-certification-manufacturing`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/iso-certification-facilities-management`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/iso-certification-logistics`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/iso-certification-technology`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const postRoutes: MetadataRoute.Sitemap = getSortedPostsData().map((post) => ({
    url: `${baseUrl}/news/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...postRoutes];
}
