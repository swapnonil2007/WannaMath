import type {
  ModuleMetadata,
  ResolvedChapterContext,
  VolumeMetadata,
} from "@/registry/types";
import type { FormulaSheetDefinition } from "@/lib/formulas/types";
import {
  BRAND_DISPLAY_NAME,
  BRAND_TAGLINE,
  CONTENT_LAST_MODIFIED,
  CREATOR,
  REPO_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE_DEFAULT,
  SITE_URL,
  absoluteUrl,
} from "@/lib/seo/siteConfig";
import {
  getChapterSeo,
  getFormulaSheetSeo,
  getModuleSeo,
  getVolumeSeo,
} from "@/lib/seo/topicSeoRegistry";
import { stripMathDelimiters } from "@/lib/mathText";
import { SUPPORT_CONFIG } from "@/config/support";

const CREATOR_ID = `${SITE_URL}/#creator`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const EDUCATIONAL_AUDIENCE = {
  "@type": "EducationalAudience",
  educationalRole: ["student", "teacher"],
};

function getCreatorNode(includeImage = false) {
  return {
    "@type": "Person",
    "@id": CREATOR_ID,
    name: CREATOR.name,
    url: CREATOR.githubUrl,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: CREATOR.affiliation,
    },
    ...(includeImage
      ? {
          image: absoluteUrl("/images/swapnonil-nath.jpg"),
          description:
            "1st-Year UG, B.Tech in Ocean Engineering and Naval Architecture at IIT Kharagpur; creator of Wanna Math.",
        }
      : {}),
    sameAs: [CREATOR.githubUrl, CREATOR.linkedinUrl, CREATOR.websiteUrl],
  };
}

function getOrganizationNode() {
  return {
    "@type": "EducationalOrganization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: BRAND_DISPLAY_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/favicon_io/android-chrome-512x512.png"),
      width: 512,
      height: 512,
    },
    founder: { "@id": CREATOR_ID },
    sameAs: [REPO_URL, CREATOR.githubUrl],
  };
}

function getWebsiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: [BRAND_DISPLAY_NAME, "Wanna Math Visualizations"],
    description: SITE_DESCRIPTION,
    url: absoluteUrl("/"),
    inLanguage: "en-US",
    publisher: { "@id": ORGANIZATION_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/visualizations?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

function buildBreadcrumbList(
  items: Array<{ name: string; path: string }>,
  pageUrl: string
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: absoluteUrl(entry.path),
    })),
  };
}

function mapAboutEntities(
  entities?: Array<{ name: string; sameAs: string }>
) {
  if (!entities || entities.length === 0) return undefined;
  return entities.map((entity) => ({
    "@type": "Thing",
    name: entity.name,
    sameAs: entity.sameAs,
  }));
}

export function buildHomeJsonLd(
  volumes: VolumeMetadata[],
  counts?: {
    totalModules: number;
    totalChapters: number;
    totalLabs: number;
    totalFormulaSheets: number;
  }
) {
  const homeUrl = absoluteUrl("/");
  const courseId = `${SITE_URL}/#textbook`;
  const totalModules =
    counts?.totalModules ??
    volumes.reduce((sum, v) => sum + v.modules.length, 0);
  const totalChapters =
    counts?.totalChapters ??
    volumes.reduce(
      (sum, v) => sum + v.modules.reduce((m, mod) => m + mod.chapters.length, 0),
      0
    );
  const totalLabs =
    counts?.totalLabs ??
    volumes.reduce(
      (sum, v) =>
        sum +
        v.modules.reduce(
          (m, mod) =>
            m + mod.chapters.reduce((c, ch) => c + ch.labs.length, 0),
          0
        ),
      0
    );
  const totalFormulaSheets = counts?.totalFormulaSheets ?? 22;

  return {
    "@context": "https://schema.org",
    "@graph": [
      getCreatorNode(),
      getOrganizationNode(),
      getWebsiteNode(),
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: homeUrl,
        name: SITE_TITLE_DEFAULT,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": courseId },
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        inLanguage: "en-US",
      },
      {
        "@type": ["Course", "LearningResource"],
        "@id": courseId,
        name: `Wanna Math — ${volumes.length}-Volume Interactive Engineering Mathematics & Statistics Textbook`,
        alternateName: [
          "Wanna Math",
          "Interactive Math Visualizations",
          BRAND_TAGLINE,
        ],
        description: `${SITE_DESCRIPTION} Covers ${volumes.length} volumes, ${totalModules} modules, ${totalChapters} chapters, ${totalLabs} interactive 2D/3D labs, and ${totalFormulaSheets} verified formula sheets.`,
        url: homeUrl,
        inLanguage: "en-US",
        isAccessibleForFree: true,
        license: REPO_URL,
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        educationalLevel: "Undergraduate Engineering & Statistics",
        educationalAudience: EDUCATIONAL_AUDIENCE,
        learningResourceType: "Interactive Textbook",
        interactivityType: "active",
        provider: { "@id": ORGANIZATION_ID },
        creator: { "@id": CREATOR_ID },
        offers: {
          "@type": "Offer",
          category: "Free",
          price: 0,
          priceCurrency: "USD",
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Online",
        },
        teaches: volumes.map((vol) => vol.title),
        hasPart: volumes.map((vol, idx) => ({
          "@type": "LearningResource",
          position: idx + 1,
          name: `Volume ${vol.volumeNumber}: ${vol.title}`,
          description: vol.description,
          url: absoluteUrl(`/${vol.slug}`),
        })),
      },
    ],
  };
}

export function buildRoadmapJsonLd(volumes: VolumeMetadata[]) {
  const roadmapUrl = absoluteUrl("/roadmap");
  const totalModules = volumes.reduce((sum, v) => sum + v.modules.length, 0);
  const totalChapters = volumes.reduce(
    (sum, v) => sum + v.modules.reduce((m, mod) => m + mod.chapters.length, 0),
    0
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      buildBreadcrumbList(
        [
          { name: BRAND_DISPLAY_NAME, path: "/" },
          {
            name: "All Topics — Curriculum Guide",
            path: "/roadmap",
          },
        ],
        roadmapUrl
      ),
      {
        "@type": "CollectionPage",
        "@id": `${roadmapUrl}#webpage`,
        url: roadmapUrl,
        name: "All Engineering Mathematics & Statistics Topics",
        description: `Complete ${volumes.length}-volume, ${totalModules}-module, ${totalChapters}-chapter curriculum covering single-variable calculus, linear algebra, multivariable & vector calculus, ODEs, PDEs, complex transforms, numerical methods, and statistics.`,
        isPartOf: { "@id": WEBSITE_ID },
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        inLanguage: "en-US",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: volumes.length,
          itemListElement: volumes.map((vol, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "LearningResource",
              name: `Volume ${vol.volumeNumber}: ${vol.title}`,
              description: vol.description,
              url: absoluteUrl(`/${vol.slug}`),
              isAccessibleForFree: true,
            },
          })),
        },
      },
    ],
  };
}

export function buildAboutJsonLd() {
  const aboutUrl = absoluteUrl("/about");

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      buildBreadcrumbList(
        [
          { name: BRAND_DISPLAY_NAME, path: "/" },
          { name: "About", path: "/about" },
        ],
        aboutUrl
      ),
      {
        "@type": ["AboutPage", "ProfilePage"],
        "@id": `${aboutUrl}#webpage`,
        url: aboutUrl,
        name: "About wanna math",
        description:
          "About wanna math — an open-source interactive 7-volume engineering mathematics and statistics resource (116 chapters, 135 2D/3D labs, 22 formula sheets) created by Swapnonil Nath (IIT Kharagpur).",
        isPartOf: { "@id": WEBSITE_ID },
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        inLanguage: "en-US",
        mainEntity: getCreatorNode(true),
      },
    ],
  };
}

export function buildDonateJsonLd() {
  const donateUrl = absoluteUrl("/donate");

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      buildBreadcrumbList(
        [
          { name: BRAND_DISPLAY_NAME, path: "/" },
          { name: "Support", path: "/donate" },
        ],
        donateUrl
      ),
      {
        "@type": "WebPage",
        "@id": `${donateUrl}#webpage`,
        url: donateUrl,
        name: "Support Wanna Math — Keep the Graph Paper Free",
        description:
          "Support Wanna Math via GitHub Sponsors—keep 7 volumes, 116 chapters, 135 interactive 2D/3D labs, and 22 formula sheets 100% free, ad-free, and open source.",
        isPartOf: { "@id": WEBSITE_ID },
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        inLanguage: "en-US",
        mainEntity: getCreatorNode(),
        potentialAction: {
          "@type": "DonateAction",
          target: SUPPORT_CONFIG.githubSponsorsUrl,
          recipient: { "@id": CREATOR_ID },
        },
      },
    ],
  };
}

export function buildHowToUseJsonLd() {
  const pageUrl = absoluteUrl("/how-to-use");

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      buildBreadcrumbList(
        [
          { name: BRAND_DISPLAY_NAME, path: "/" },
          { name: "How to Use Wanna Math", path: "/how-to-use" },
        ],
        pageUrl
      ),
      {
        "@type": ["WebPage", "HowTo", "LearningResource"],
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "How to Use Wanna Math",
        description:
          "Interactive orientation guide explaining how to browse Engineering Math, Statistics, Visualizations, Glossary, and Formula Sheets, type live equations, and orbit 3D WebGL viewports.",
        isPartOf: { "@id": WEBSITE_ID },
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        inLanguage: "en-US",
        isAccessibleForFree: true,
        learningResourceType: "User Guide",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Choose Engineering Math, Statistics, Visualizations, or Formula Sheets",
            text: "Open Engineering Math or Statistics in the top navigation bar, press Ctrl+K / ⌘K to search any topic, jump into Formula Sheets, or browse /visualizations.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Experiment with Custom Equations & Sliders",
            text: "Use MathExpressionInput to plot custom curves and scrub interactive sliders.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Orbit 3D Surfaces & Run Simulations",
            text: "Drag 3D WebGL viewports to orbit, click 2D canvases directly, and run live statistical simulations.",
          },
        ],
      },
    ],
  };
}

export function buildFormulasIndexJsonLd(sheets: FormulaSheetDefinition[]) {
  const indexUrl = absoluteUrl("/formulas");

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      buildBreadcrumbList(
        [
          { name: BRAND_DISPLAY_NAME, path: "/" },
          { name: "Formula Reference Sheets", path: "/formulas" },
        ],
        indexUrl
      ),
      {
        "@type": "CollectionPage",
        "@id": `${indexUrl}#webpage`,
        url: indexUrl,
        name: "Calculus, Engineering Math & Statistics Formula Reference Sheets",
        description: `Verified mathematical reference formula sheets (${sheets
          .map((s) => s.shortTitle)
          .join(", ")}) with explicit conditions, tables, and worked steps.`,
        isPartOf: { "@id": WEBSITE_ID },
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        inLanguage: "en-US",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: sheets.length,
          itemListElement: sheets.map((sheet, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "LearningResource",
              name: sheet.title,
              description: sheet.subtitle,
              url: absoluteUrl(`/formulas/${sheet.slug}`),
              isAccessibleForFree: true,
            },
          })),
        },
      },
    ],
  };
}

export function buildFormulaSheetJsonLd(sheet: FormulaSheetDefinition) {
  const pageUrl = absoluteUrl(`/formulas/${sheet.slug}`);
  const seo = getFormulaSheetSeo(sheet);
  const about = mapAboutEntities(seo.aboutEntities);

  return {
    "@context": "https://schema.org",
    "@graph": [
      getCreatorNode(),
      getOrganizationNode(),
      buildBreadcrumbList(
        [
          { name: BRAND_DISPLAY_NAME, path: "/" },
          { name: "Formula Reference Sheets", path: "/formulas" },
          { name: sheet.shortTitle, path: `/formulas/${sheet.slug}` },
        ],
        pageUrl
      ),
      {
        "@type": ["LearningResource", "TechArticle"],
        "@id": `${pageUrl}#formula-sheet`,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        headline: sheet.title,
        name: sheet.title,
        description: seo.seoDescription,
        image: absoluteUrl(`/formulas/${sheet.slug}/opengraph-image`),
        inLanguage: "en-US",
        isAccessibleForFree: true,
        license: REPO_URL,
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        learningResourceType: "Formula Reference Sheet",
        educationalLevel: "Undergraduate Engineering",
        educationalAudience: EDUCATIONAL_AUDIENCE,
        keywords: seo.keywords,
        ...(about ? { about } : {}),
        isRelatedTo: absoluteUrl(sheet.backChapterRoute),
        author: { "@id": CREATOR_ID },
        publisher: { "@id": ORGANIZATION_ID },
        isPartOf: {
          "@type": "CollectionPage",
          name: "Formula Reference Sheets",
          url: absoluteUrl("/formulas"),
        },
        hasPart: sheet.sections.map((section) => ({
          "@type": "WebPageElement",
          name: stripMathDelimiters(section.title),
          url: `${pageUrl}#${section.id}`,
        })),
      },
    ],
  };
}

export function buildVolumeJsonLd(volume: VolumeMetadata) {
  const volumeUrl = absoluteUrl(`/${volume.slug}`);
  const seo = getVolumeSeo(volume);
  const about = mapAboutEntities(seo.aboutEntities);

  return {
    "@context": "https://schema.org",
    "@graph": [
      getCreatorNode(),
      getOrganizationNode(),
      buildBreadcrumbList(
        [
          { name: BRAND_DISPLAY_NAME, path: "/" },
          {
            name: `Volume ${volume.volumeNumber}: ${volume.title}`,
            path: `/${volume.slug}`,
          },
        ],
        volumeUrl
      ),
      {
        "@type": ["Course", "LearningResource"],
        "@id": `${volumeUrl}#volume`,
        url: volumeUrl,
        name: `Volume ${volume.volumeNumber}: ${volume.title}`,
        ...(seo.searchAliases?.length
          ? { alternateName: seo.searchAliases }
          : {}),
        description: seo.seoDescription,
        image: absoluteUrl(`/${volume.slug}/opengraph-image`),
        inLanguage: "en-US",
        isAccessibleForFree: true,
        license: REPO_URL,
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        educationalLevel: "Undergraduate Engineering",
        educationalAudience: EDUCATIONAL_AUDIENCE,
        learningResourceType: "Textbook Volume",
        interactivityType: "active",
        keywords: seo.keywords,
        ...(about ? { about } : {}),
        teaches: volume.engineeringApplications,
        provider: { "@id": ORGANIZATION_ID },
        author: { "@id": CREATOR_ID },
        isPartOf: { "@id": WEBSITE_ID },
        offers: {
          "@type": "Offer",
          category: "Free",
          price: 0,
          priceCurrency: "USD",
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Online",
        },
        hasPart: volume.modules.map((mod, idx) => ({
          "@type": "LearningResource",
          position: idx + 1,
          name: `Module ${mod.numberLabel}: ${stripMathDelimiters(mod.title)}`,
          description: stripMathDelimiters(mod.description),
          url: absoluteUrl(`/${volume.slug}/${mod.slug}`),
        })),
      },
    ],
  };
}

export function buildModuleJsonLd(volume: VolumeMetadata, mod: ModuleMetadata) {
  const moduleUrl = absoluteUrl(`/${volume.slug}/${mod.slug}`);
  const seo = getModuleSeo(volume, mod);
  const about = mapAboutEntities(seo.aboutEntities);

  return {
    "@context": "https://schema.org",
    "@graph": [
      getCreatorNode(),
      getOrganizationNode(),
      buildBreadcrumbList(
        [
          { name: BRAND_DISPLAY_NAME, path: "/" },
          {
            name: `Volume ${volume.volumeNumber}: ${volume.title}`,
            path: `/${volume.slug}`,
          },
          {
            name: `Module ${mod.numberLabel}: ${stripMathDelimiters(mod.title)}`,
            path: `/${volume.slug}/${mod.slug}`,
          },
        ],
        moduleUrl
      ),
      {
        "@type": ["CollectionPage", "LearningResource"],
        "@id": `${moduleUrl}#module`,
        url: moduleUrl,
        name: `Module ${mod.numberLabel}: ${stripMathDelimiters(mod.title)}`,
        description: seo.seoDescription,
        inLanguage: "en-US",
        isAccessibleForFree: true,
        license: REPO_URL,
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        educationalLevel: "Undergraduate Engineering",
        educationalAudience: EDUCATIONAL_AUDIENCE,
        learningResourceType: "Curriculum Module",
        keywords: seo.keywords,
        ...(about ? { about } : {}),
        author: { "@id": CREATOR_ID },
        publisher: { "@id": ORGANIZATION_ID },
        isPartOf: {
          "@type": "LearningResource",
          name: `Volume ${volume.volumeNumber}: ${volume.title}`,
          url: absoluteUrl(`/${volume.slug}`),
        },
        hasPart: mod.chapters.map((chapter, idx) => ({
          "@type": "LearningResource",
          position: idx + 1,
          name: `${chapter.id} ${stripMathDelimiters(chapter.title)}`,
          description: stripMathDelimiters(chapter.subtitle),
          timeRequired: `PT${chapter.estimatedMinutes}M`,
          url: absoluteUrl(`/${volume.slug}/${mod.slug}/${chapter.slug}`),
        })),
      },
    ],
  };
}

export function buildChapterJsonLd(resolved: ResolvedChapterContext) {
  const { volume, module: mod, chapter, route } = resolved;
  const chapterUrl = absoluteUrl(route);
  const cleanTitle = stripMathDelimiters(chapter.title);
  const cleanModTitle = stripMathDelimiters(mod.title);
  const cleanSubtitle = stripMathDelimiters(chapter.subtitle);
  const seo = getChapterSeo(resolved);
  const about = mapAboutEntities(seo.aboutEntities);
  const fullDescription = [cleanSubtitle, chapter.engineeringContext]
    .filter(Boolean)
    .join(" ");

  const mergedKeywords = Array.from(
    new Set([
      ...seo.keywords,
      volume.title,
      cleanModTitle,
      cleanTitle,
      ...chapter.labs.map((lab) => stripMathDelimiters(lab.title)),
    ])
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      getCreatorNode(),
      getOrganizationNode(),
      buildBreadcrumbList(
        [
          { name: BRAND_DISPLAY_NAME, path: "/" },
          {
            name: `Volume ${volume.volumeNumber}: ${volume.title}`,
            path: `/${volume.slug}`,
          },
          {
            name: `Module ${mod.numberLabel}: ${cleanModTitle}`,
            path: `/${volume.slug}/${mod.slug}`,
          },
          {
            name: `${chapter.id} ${cleanTitle}`,
            path: route,
          },
        ],
        chapterUrl
      ),
      {
        "@type": ["LearningResource", "TechArticle"],
        "@id": `${chapterUrl}#chapter`,
        url: chapterUrl,
        mainEntityOfPage: chapterUrl,
        headline: `${chapter.id}: ${cleanTitle}`,
        name: cleanTitle,
        ...(seo.searchAliases?.length
          ? { alternateName: seo.searchAliases }
          : {}),
        description: fullDescription,
        ...(chapter.pedagogicalRhythm
          ? {
              abstract: stripMathDelimiters(
                `${chapter.pedagogicalRhythm.question} ${chapter.pedagogicalRhythm.edgeCasesAndBridge}`
              ),
            }
          : {}),
        ...(chapter.heroIntro
          ? {
              mainEntity: {
                "@type": "Question",
                name: stripMathDelimiters(chapter.heroIntro.questionToAsk),
                acceptedAnswer: {
                  "@type": "Answer",
                  text: stripMathDelimiters(
                    chapter.heroIntro.briefExplanation.join(" ")
                  ),
                },
              },
            }
          : {}),
        image: absoluteUrl(`${route}/opengraph-image`),
        inLanguage: "en-US",
        isAccessibleForFree: true,
        license: REPO_URL,
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        learningResourceType: "Interactive Mathematics Lesson",
        interactivityType: "active",
        educationalUse: [
          "Instruction",
          "Interactive Visualization",
          "Self Assessment",
        ],
        educationalLevel: "Undergraduate Engineering",
        educationalAudience: EDUCATIONAL_AUDIENCE,
        timeRequired: `PT${chapter.estimatedMinutes}M`,
        keywords: mergedKeywords,
        ...(about ? { about } : {}),
        teaches: [cleanTitle, cleanModTitle],
        author: { "@id": CREATOR_ID },
        publisher: { "@id": ORGANIZATION_ID },
        isPartOf: {
          "@type": "LearningResource",
          name: `Module ${mod.numberLabel}: ${cleanModTitle}`,
          url: absoluteUrl(`/${volume.slug}/${mod.slug}`),
        },
        ...(chapter.labs.length > 0
          ? {
              hasPart: chapter.labs.map((lab) => ({
                "@type": ["WebApplication", "LearningResource"],
                name: stripMathDelimiters(lab.title),
                description: stripMathDelimiters(lab.summary),
                url: `${chapterUrl}#${lab.slug}`,
                applicationCategory: "EducationalApplication",
                applicationSubCategory: "Interactive Math Visualization",
                operatingSystem: "Any",
                isAccessibleForFree: true,
                offers: {
                  "@type": "Offer",
                  price: 0,
                  priceCurrency: "USD",
                },
                browserRequirements:
                  "Requires JavaScript with SVG and WebGL support",
              })),
            }
          : {}),
      },
    ],
  };
}

export function buildVisualizationsJsonLd(
  resolvedChapters: ResolvedChapterContext[]
) {
  const pageUrl = absoluteUrl("/visualizations");
  const labItems = resolvedChapters.flatMap((item) =>
    item.chapter.labs.map((lab) => ({
      name: stripMathDelimiters(lab.title),
      description: stripMathDelimiters(lab.summary),
      url: absoluteUrl(`${item.route}#${lab.slug}`),
      chapterTitle: stripMathDelimiters(item.chapter.title),
      volumeTitle: item.volume.title,
    }))
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      buildBreadcrumbList(
        [
          { name: BRAND_DISPLAY_NAME, path: "/" },
          { name: "Interactive Math Visualizations", path: "/visualizations" },
        ],
        pageUrl
      ),
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Interactive Math Visualizations (${labItems.length} Live 2D & 3D Labs)`,
        description: `Browse and filter all ${labItems.length} free browser-based 2D SVG and 3D WebGL math & statistics visualizations across Wanna Math.`,
        isPartOf: { "@id": WEBSITE_ID },
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        inLanguage: "en-US",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: labItems.length,
          itemListElement: labItems.map((entry, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": ["WebApplication", "LearningResource"],
              name: entry.name,
              description: `${entry.description} (${entry.volumeTitle} — ${entry.chapterTitle})`,
              url: entry.url,
              applicationCategory: "EducationalApplication",
              operatingSystem: "Any",
              isAccessibleForFree: true,
            },
          })),
        },
      },
    ],
  };
}

export function buildGlossaryJsonLd(
  terms: Array<{
    slug: string;
    term: string;
    visualDefinition: string;
    sameAs?: string;
  }>
) {
  const pageUrl = absoluteUrl("/glossary");
  const termSetId = `${pageUrl}#termset`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      buildBreadcrumbList(
        [
          { name: BRAND_DISPLAY_NAME, path: "/" },
          { name: "Visual Math Glossary", path: "/glossary" },
        ],
        pageUrl
      ),
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Visual Math & Statistics Glossary",
        description:
          "A–Z visual definitions of core calculus, linear algebra, multivariable, differential equations, complex analysis, numerical methods, and statistics concepts.",
        isPartOf: { "@id": WEBSITE_ID },
        datePublished: CONTENT_LAST_MODIFIED,
        dateModified: CONTENT_LAST_MODIFIED,
        inLanguage: "en-US",
        mainEntity: { "@id": termSetId },
      },
      {
        "@type": "DefinedTermSet",
        "@id": termSetId,
        name: "Wanna Math Visual Mathematics & Statistics Glossary",
        url: pageUrl,
        hasDefinedTerm: terms.map((entry) => ({
          "@type": "DefinedTerm",
          name: entry.term,
          description: entry.visualDefinition,
          url: `${pageUrl}#${entry.slug}`,
          ...(entry.sameAs ? { sameAs: entry.sameAs } : {}),
          inDefinedTermSet: termSetId,
        })),
      },
    ],
  };
}
