import type { SEOMetadata } from './seo';
import type { StrapiTimestamps } from './strapi';

export interface PageAttributes extends StrapiTimestamps {
  title: string;
  slug: string;
  body: string;
  seo?: SEOMetadata;
}

export interface Page {
  id: number;
  title: string;
  slug: string;
  body: string;
  seo?: SEOMetadata;
}
