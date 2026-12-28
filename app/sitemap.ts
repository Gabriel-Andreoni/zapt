import type { MetadataRoute } from "next";
import { projects, projectPageUrl } from "@/lib/projects";
import { services, serviceUrl } from "@/lib/services";
import { siteUrl } from "@/lib/site";

// Cada página nova do site precisa entrar nesta lista.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...services.map(({ slug }) => ({ url: `${siteUrl}${serviceUrl(slug)}` })),
    ...projects.map(({ id }) => ({ url: `${siteUrl}${projectPageUrl(id)}` })),
  ];
}
