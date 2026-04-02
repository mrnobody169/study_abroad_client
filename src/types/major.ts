import type { StrapiTimestamps } from './strapi';
import type { SEOMetadata } from './seo';

export interface MajorAttributes extends StrapiTimestamps {
  name: string;
  slug: string;
  description: string;
  category: 'engineering' | 'humanities' | 'business' | 'arts' | 'sciences' | 'medicine' | 'language' | 'other';
  averageTuition?: number;
  careerProspects?: string;
  seo?: SEOMetadata;
}

export interface Major {
  id: number;
  name: string;
  slug: string;
  description: string;
  category: MajorAttributes['category'];
  averageTuition?: number;
  careerProspects?: string;
  seo?: SEOMetadata;
}
