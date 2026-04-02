import type { StrapiImage, StrapiTimestamps } from './strapi';
import type { SEOMetadata } from './seo';

export interface ServiceAttributes extends StrapiTimestamps {
  title: string;
  slug: string;
  shortDescription: string;
  body: string;
  icon?: string;
  featuredImage?: StrapiImage | null;
  order: number;
  seo?: SEOMetadata;
}

export interface Service {
  id: number;
  title: string;
  slug: string;
  shortDescription: string;
  body: string;
  icon?: string;
  featuredImageUrl?: string;
  order: number;
  seo?: SEOMetadata;
}
