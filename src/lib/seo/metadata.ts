/**
 * SEO metadata utilities.
 *
 * Generates Next.js Metadata objects from CMS SEO fields.
 * Every page calls `buildMetadata()` inside its `generateMetadata` export.
 */

import type { Metadata } from 'next';
import type { SEOMetadata } from '@/types';
import { siteConfig } from '@/config/site';

interface MetadataInput {
  /** CMS SEO component (optional — falls back to defaults) */
  seo?: SEOMetadata;
  /** Fallback title if SEO field is empty */
  fallbackTitle: string;
  /** Fallback description if SEO field is empty */
  fallbackDescription?: string;
  /** Page path for canonical (e.g. '/schools/yonsei') */
  path: string;
  /** Override og:image URL */
  ogImage?: string;
  /** Article-specific metadata */
  article?: {
    publishedTime: string;
    modifiedTime: string;
    authors: string[];
    tags: string[];
  };
}

export function buildMetadata(input: MetadataInput): Metadata {
  const { seo, fallbackTitle, fallbackDescription, path, ogImage, article } = input;

  const title = seo?.metaTitle || fallbackTitle;
  const description = seo?.metaDescription || fallbackDescription || siteConfig.description;
  const canonical = seo?.canonicalURL || `${siteConfig.url}${path}`;
  const image = seo?.ogImage || ogImage || siteConfig.ogImage;

  const metadata: Metadata = {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: article ? 'article' : 'website',
      images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: {
      index: seo?.noIndex ? false : true,
      follow: seo?.noFollow ? false : true,
    },
  };

  if (article) {
    metadata.openGraph = {
      ...metadata.openGraph,
      type: 'article',
      publishedTime: article.publishedTime,
      modifiedTime: article.modifiedTime,
      authors: article.authors,
      tags: article.tags,
    };
  }

  return metadata;
}

/**
 * Default metadata for root layout
 */
export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    siteName: siteConfig.name,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};
