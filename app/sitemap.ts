import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tatvahq.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/radhika",
    "/aadhya",
    "/pricing",
    "/replace-telecaller",
    "/demo",
    "/blog",
    "/case-studies",
    "/about",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
