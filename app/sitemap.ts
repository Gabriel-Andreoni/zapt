import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Cada página nova do site precisa entrar nesta lista.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }];
}
