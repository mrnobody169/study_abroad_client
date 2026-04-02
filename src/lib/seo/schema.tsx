/**
 * JSON-LD Structured Data generators.
 *
 * Each function returns a plain object to be serialized via
 * <script type="application/ld+json"> in the page head.
 */

import { siteConfig } from '@/config/site';
import type { School, Article, Author, FAQ } from '@/types';

type WithContext<T> = T & { '@context': 'https://schema.org' };

/* ------------------------------------------------------------------ */
/*  Organization — injected in root layout, site-wide                 */
/* ------------------------------------------------------------------ */
export function organizationSchema(): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    description: siteConfig.description,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'VN',
      addressLocality: siteConfig.address,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phone,
      contactType: 'customer service',
      availableLanguage: ['Vietnamese', 'Korean'],
    },
    sameAs: Object.values(siteConfig.socials),
  };
}

/* ------------------------------------------------------------------ */
/*  Article — blog posts, guides, case studies                        */
/* ------------------------------------------------------------------ */
export function articleSchema(article: Article): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.featuredImageUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: article.author
      ? {
          '@type': 'Person',
          name: article.author.name,
          url: `${siteConfig.url}/authors/${article.author.slug}`,
        }
      : undefined,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: { '@type': 'ImageObject', url: `${siteConfig.url}/logo.png` },
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${article.slug}`,
  };
}

/* ------------------------------------------------------------------ */
/*  CollegeOrUniversity — school detail pages                         */
/* ------------------------------------------------------------------ */
export function schoolSchema(school: School): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: school.name,
    alternateName: school.nameKorean,
    url: school.websiteUrl,
    description: school.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: school.city,
      addressRegion: school.province,
      addressCountry: 'KR',
    },
    logo: school.logoUrl,
  };
}

/* ------------------------------------------------------------------ */
/*  Person — author profile pages (E-E-A-T)                          */
/* ------------------------------------------------------------------ */
export function personSchema(author: Author): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: author.name,
    jobTitle: author.role,
    description: author.bio,
    image: author.avatarUrl,
    url: `${siteConfig.url}/authors/${author.slug}`,
    sameAs: author.linkedinUrl ? [author.linkedinUrl] : undefined,
  };
}

/* ------------------------------------------------------------------ */
/*  FAQPage — FAQ sections                                            */
/* ------------------------------------------------------------------ */
export function faqSchema(faqs: FAQ[]): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/* ------------------------------------------------------------------ */
/*  BreadcrumbList — used on every page                               */
/* ------------------------------------------------------------------ */
export function breadcrumbSchema(
  items: { name: string; href: string }[]
): WithContext<Record<string, unknown>> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href}`,
    })),
  };
}

/* ------------------------------------------------------------------ */
/*  Helper: renders schema to a <script> tag string                   */
/* ------------------------------------------------------------------ */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
