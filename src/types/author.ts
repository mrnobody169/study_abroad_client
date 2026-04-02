import type { StrapiImage, StrapiTimestamps } from './strapi';
import type { SEOMetadata } from './seo';

export interface AuthorAttributes extends StrapiTimestamps {
  name: string;
  slug: string;
  role: string;
  bio: string;
  avatar?: StrapiImage | null;
  experienceYears: number;
  certifications?: string;
  linkedinUrl?: string;
  seo?: SEOMetadata;
}

export interface Author {
  id: number;
  name: string;
  slug: string;
  role: string;
  bio: string;
  avatarUrl?: string;
  experienceYears: number;
  certifications?: string;
  linkedinUrl?: string;
  seo?: SEOMetadata;
}
