import type { StrapiTimestamps } from './strapi';

export interface FAQAttributes extends StrapiTimestamps {
  question: string;
  answer: string;
  category: string;
  order: number;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
  order: number;
}
