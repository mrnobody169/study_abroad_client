import type { StrapiImage, StrapiTimestamps } from './strapi';

export interface TestimonialAttributes extends StrapiTimestamps {
  studentName: string;
  slug: string;
  visaType: 'D4-1' | 'D2' | 'D4-7' | 'other';
  schoolName: string;
  yearEnrolled: number;
  story: string;
  quote?: string;
  photo?: StrapiImage | null;
  proofImage?: StrapiImage | null;
  featured: boolean;
}

export interface Testimonial {
  id: number;
  studentName: string;
  slug: string;
  visaType: TestimonialAttributes['visaType'];
  schoolName: string;
  yearEnrolled: number;
  story: string;
  quote?: string;
  photoUrl?: string;
  proofImageUrl?: string;
  featured: boolean;
  publishedAt: string;
}
