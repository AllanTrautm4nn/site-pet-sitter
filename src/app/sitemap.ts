import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "servicos/", "banho-e-tosa/", "sobre/", "agendar/", "contato/"].map((p) => ({
    url: `${siteConfig.url}/${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
