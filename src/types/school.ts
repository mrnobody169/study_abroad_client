import type { StrapiImage, StrapiTimestamps } from './strapi';
import type { SEOMetadata } from './seo';

/** Raw Strapi v5 school fields (flat) */
export interface SchoolAttributes extends StrapiTimestamps {
  name: string;
  nameKorean?: string;
  slug: string;
  type: 'public' | 'private';
  tier: 'sky' | 'top10' | 'top30' | 'regional' | 'language-institute';
  city: string;
  province: string;
  description: string;
  tuitionFeeMin: number;
  tuitionFeeMax: number;
  topikRequirement?: number;
  gpaRequirement?: number;
  scholarshipAvailable: boolean;
  scholarshipDetails?: string;
  websiteUrl?: string;
  applicationDeadlines?: string;
  logo?: StrapiImage | null;
  gallery?: StrapiImage[];
  majors?: { id: number; name: string; slug: string }[];
  seo?: SEOMetadata;
  featured: boolean;
}

/** Flattened school object for frontend consumption */
export interface School {
  id: number;
  name: string;
  nameKorean?: string;
  slug: string;
  type: 'public' | 'private';
  tier: SchoolAttributes['tier'];
  city: string;
  province: string;
  description: string;
  tuitionFeeMin: number;
  tuitionFeeMax: number;
  topikRequirement?: number;
  gpaRequirement?: number;
  scholarshipAvailable: boolean;
  scholarshipDetails?: string;
  websiteUrl?: string;
  applicationDeadlines?: string;
  logoUrl?: string;
  galleryUrls?: string[];
  featured: boolean;
  seo?: SEOMetadata;
}
