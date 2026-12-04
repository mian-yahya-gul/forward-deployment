import type { Metadata } from "next";

import { founder, siteRegions, siteUrl } from "@/lib/data/site";

export const SITE_NAME = "DeosAI Labs";

/** `@id` of the Organization node; other schema nodes reference it instead of repeating it. */
export const ORGANIZATION_ID = `${siteUrl}/#organization`;

/** Absolute URL for a site path ("/services" -> "https://www.deosailabs.com/services"). */
export function absoluteUrl(path: string) {
  return path === "/" || path === "" ? siteUrl : `${siteUrl}${path}`;
}

const BRAND_SUFFIX = " — DeosAI Labs";
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "DeosAI Labs — AI Engineering, Business Automation & Forward Deployment",
};

/** Search results cut titles at roughly 60 characters; drop the brand suffix when it would push past that. */
export function fitTitle(title: string, max = 60) {
  return title.length > max && title.endsWith(BRAND_SUFFIX) ? title.slice(0, -BRAND_SUFFIX.length) : title;
}

/** Trim a description to ~160 characters, preferring a sentence boundary, else a word boundary with an ellipsis. */
export function clampDescription(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const window = clean.slice(0, max);
  const sentenceEnd = Math.max(window.lastIndexOf(". "), window.lastIndexOf("? "), window.lastIndexOf("! "));
  if (sentenceEnd >= 70) return window.slice(0, sentenceEnd + 1);
  return window.slice(0, window.lastIndexOf(" ")).replace(/[,;:—-]+$/, "") + "…";
}

interface PageMetadataInput {
  /** Full <title>, brand suffix included — the root layout template is "%s". */
  title: string;
  description: string;
  /** Site-relative path, e.g. "/services/ai-strategy". Becomes the canonical URL. */
  path: string;
  type?: "website" | "article";
  /** ISO date; only used when type is "article". */
  publishedTime?: string;
  authors?: string[];
}

/**
 * One place that produces title, description, canonical, Open Graph and Twitter
 * metadata so every page is consistent. Note: a page-level `openGraph` replaces the
 * layout's wholesale, which is why siteName/type are repeated here.
 */
export function buildMetadata({
  title: rawTitle,
  description: rawDescription,
  path,
  type = "website",
  publishedTime,
  authors,
}: PageMetadataInput): Metadata {
  const title = fitTitle(rawTitle);
  const description = clampDescription(rawDescription);
  const images = [OG_IMAGE];

  return {
    title,
    description,
    // One English version serves every market, so hreflang names it for English and as the default.
    alternates: { canonical: path, languages: { en: path, "x-default": path } },
    openGraph:
      type === "article"
        ? { type: "article", siteName: SITE_NAME, title, description, url: path, images, publishedTime, authors }
        : { type: "website", siteName: SITE_NAME, title, description, url: path, images },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export interface BreadcrumbCrumb {
  label: string;
  href?: string;
}

/** BreadcrumbList. The final (current) item intentionally has no `item` URL, which schema.org/Google allow. */
export function breadcrumbSchema(items: BreadcrumbCrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

/** FAQPage. Only pass questions that are visibly rendered on the same page. */
export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Full names for the ISO codes in `siteRegions.marketCodes`; schema.org Country.name expects a name, not a code. */
const COUNTRY_NAMES: Record<string, string> = {
  US: "United States",
  GB: "United Kingdom",
  AE: "United Arab Emirates",
  SA: "Saudi Arabia",
  PK: "Pakistan",
  QA: "Qatar",
  KW: "Kuwait",
  BH: "Bahrain",
  OM: "Oman",
  JO: "Jordan",
  EG: "Egypt",
  MA: "Morocco",
};

/** schema.org Country nodes for every market named in `siteRegions`, with real country names. */
export function areaServedSchema() {
  return siteRegions.marketCodes.map((code) => ({ "@type": "Country", name: COUNTRY_NAMES[code] ?? code }));
}

/** One Service per commercial package, with an indicative starting price (USD). */
export function offerServiceSchema(input: {
  name: string;
  description: string;
  path: string;
  minPrice: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.name,
    description: `${input.description} Indicative starting price; not a quotation.`,
    url: absoluteUrl(input.path),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: areaServedSchema(),
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        minPrice: input.minPrice,
      },
      availability: "https://schema.org/InStock",
    },
  };
}

export function serviceSchema(input: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: areaServedSchema(),
  };
}

export function articleSchema(input: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  section?: string;
  wordCount?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    inLanguage: "en-US",
    ...(input.section ? { articleSection: input.section } : {}),
    ...(input.wordCount ? { wordCount: input.wordCount } : {}),
    author: {
      "@type": "Person",
      name: founder.name,
      jobTitle: founder.jobTitle,
      url: absoluteUrl("/about"),
      sameAs: [founder.profileUrl],
    },
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function itemListSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}
