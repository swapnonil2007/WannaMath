import type { MetadataRoute } from "next";
import { getAllVolumes } from "@/registry/index";
import { getAllFormulaSheets } from "@/lib/formulas";
import { CONTENT_LAST_MODIFIED, absoluteUrl } from "@/lib/seo/siteConfig";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const volumes = getAllVolumes();
  const formulaSheets = getAllFormulaSheets();
  const lastModified = new Date(CONTENT_LAST_MODIFIED);

  const entries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/visualizations"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/roadmap"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/glossary"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/formulas"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/how-to-use"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/about"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/donate"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  for (const sheet of formulaSheets) {
    entries.push({
      url: absoluteUrl(`/formulas/${sheet.slug}`),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const volume of volumes) {
    entries.push({
      url: absoluteUrl(`/${volume.slug}`),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    });

    for (const mod of volume.modules) {
      entries.push({
        url: absoluteUrl(`/${volume.slug}/${mod.slug}`),
        lastModified,
        changeFrequency: "weekly",
        priority: 0.85,
      });

      for (const chapter of mod.chapters) {
        entries.push({
          url: absoluteUrl(`/${volume.slug}/${mod.slug}/${chapter.slug}`),
          lastModified,
          changeFrequency: "monthly",
          priority: 0.8,
        });
      }
    }
  }

  return entries;
}
