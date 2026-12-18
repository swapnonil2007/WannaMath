import type { Metadata } from "next";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://wannamath.app");

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
export const CONTENT_LAST_MODIFIED = "2026-12-18";

export const SITE_NAME = "Wanna Math";
export const BRAND_DISPLAY_NAME = "wanna math";
export const BRAND_TAGLINE = "Math ain't scary (not anymore)";

export const SITE_TITLE_DEFAULT =
  "Wanna Math — Interactive Math Visualizations & Textbook";

export const SITE_DESCRIPTION =
  "Free interactive math visualizations & textbook: explore calculus, linear algebra, multivariable 3D, ODEs, transforms, numerical methods & statistics visually.";

export const REPO_URL = "https://github.com/swapnonil2007/WannaMath";
export const REPO_ISSUES_URL =
  "https://github.com/swapnonil2007/WannaMath/issues";

export const CREATOR = {
  name: "Swapnonil Nath",
  affiliation: "IIT Kharagpur",
  githubHandle: "@swapnonil2007",
  githubUrl: "https://github.com/swapnonil2007",
  linkedinUrl: "https://www.linkedin.com/in/swapnonil-nath-gmb-expert/",
  websiteUrl: "https://spotmybusiness.in",
  websiteLabel: "spotmybusiness.in",
} as const;

export const SITE_KEYWORDS = [
  "Wanna Math",
  "math visualization",
  "interactive math visualizations",
  "math explained visually",
  "interactive mathematics textbook",
  "single variable calculus",
  "linear algebra visualization",
  "eigenvalues and eigenvectors explained visually",
  "multivariable calculus 3D",
  "double integrals visualization",
  "triple integrals visualization",
  "Jacobian determinant",
  "vector calculus",
  "differential equations",
  "Laplace and Fourier transforms",
  "numerical methods",
  "statistics visualization",
  "linear regression explained visually",
  "Bayes theorem visual",
  "Central Limit Theorem simulation",
  "engineering math formula sheets",
];

export function absoluteUrl(path: string = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (normalizedPath === "/") {
    return `${SITE_URL}/`;
  }
  return `${SITE_URL}${normalizedPath.replace(/\/+$/, "")}`;
}

export function cleanMetadataText(value: string, maxLength?: number): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (!maxLength || normalized.length <= maxLength) {
    return normalized;
  }
  const sliced = normalized.slice(0, maxLength - 1);
  const lastPeriod = sliced.lastIndexOf(". ");
  if (lastPeriod >= Math.floor(maxLength * 0.55)) {
    return sliced.slice(0, lastPeriod + 1).trimEnd();
  }
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}…`;
}

interface BuildPageMetadataInput {
  title: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  keywords?: string[];
  useSegmentOgImage?: boolean;
  llmsAlternatePath?: string;
  robots?: Metadata["robots"];
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  type = "website",
  keywords,
  useSegmentOgImage = false,
  llmsAlternatePath,
  robots,
}: BuildPageMetadataInput): Metadata {
  const cleanDescription = cleanMetadataText(description, 160);
  const canonicalUrl = absoluteUrl(path);
  const resolvedOgTitle = absoluteTitle ?? `${title} | ${SITE_NAME}`;
  const isHome = path === "/";
  const omitFallbackOgImages = isHome || useSegmentOgImage;
  const mergedKeywords = keywords?.length
    ? Array.from(new Set([...keywords, "Wanna Math", "interactive math visualization"]))
    : undefined;

  const textPlainAlternates: Array<{ url: string; title: string }> = [
    {
      url: "/llms.txt",
      title: "Wanna Math LLMs Summary",
    },
    {
      url: "/llms-full.txt",
      title: "Wanna Math Full Textbook Catalog (LLMs)",
    },
  ];
  if (llmsAlternatePath) {
    textPlainAlternates.push({
      url: llmsAlternatePath,
      title: "Wanna Math Volume Markdown (LLMs)",
    });
  }

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description: cleanDescription,
    ...(mergedKeywords ? { keywords: mergedKeywords } : {}),
    alternates: {
      canonical: path,
      types: {
        "text/plain": textPlainAlternates,
      },
    },
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: "en_US",
      url: canonicalUrl,
      title: resolvedOgTitle,
      description: cleanDescription,
      ...(omitFallbackOgImages
        ? {}
        : {
            images: [
              {
                url: "/opengraph-image",
                width: 1200,
                height: 630,
                alt: `${SITE_NAME} — ${BRAND_TAGLINE}`,
              },
            ],
          }),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: cleanDescription,
      ...(omitFallbackOgImages
        ? {}
        : {
            images: [
              {
                url: "/twitter-image",
                width: 1200,
                height: 630,
                alt: `${SITE_NAME} — ${BRAND_TAGLINE}`,
              },
            ],
          }),
    },
    ...(robots ? { robots } : {}),
  };
}
