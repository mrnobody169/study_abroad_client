import type { StrapiImage, StrapiTimestamps } from './strapi';
import type { SEOMetadata } from './seo';

export type ArticleType = 'blog' | 'guide' | 'news' | 'case-study' | 'comparison';

/** Raw Strapi v5 article fields (flat, no .attributes wrapper) */
export interface ArticleAttributes extends StrapiTimestamps {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  type: ArticleType;
  featuredImage?: StrapiImage | null;
  author?: {
    id: number;
    documentId: string;
    name: string;
    slug: string;
    role: string;
    avatar?: StrapiImage | null;
  } | null;
  categories?: { id: number; name: string; slug: string }[];
  tags?: { id: number; name: string; slug: string }[];
  readingTime?: number;
  featured: boolean;
  seo?: SEOMetadata;
}

export interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  type: ArticleType;
  featuredImageUrl?: string;
  author?: {
    name: string;
    slug: string;
    avatarUrl?: string;
    role: string;
  };
  categories: { name: string; slug: string }[];
  tags: { name: string; slug: string }[];
  readingTime?: number;
  featured: boolean;
  publishedAt: string;
  updatedAt: string;
  seo?: SEOMetadata;
}
