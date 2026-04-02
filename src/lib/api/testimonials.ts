import { strapiGet, strapiMediaUrl } from './client';
import type { StrapiResponse, TestimonialAttributes, Testimonial } from '@/types';

const POPULATE = 'populate=*';

function toTestimonial(e: TestimonialAttributes & { id: number }): Testimonial {
  return {
    id: e.id,
    studentName: e.studentName,
    slug: e.slug,
    visaType: e.visaType,
    schoolName: e.schoolName,
    yearEnrolled: e.yearEnrolled,
    story: e.story,
    quote: e.quote,
    photoUrl: strapiMediaUrl(e.photo?.url),
    proofImageUrl: strapiMediaUrl(e.proofImage?.url),
    featured: e.featured,
    publishedAt: e.publishedAt ?? e.createdAt,
  };
}

export async function getTestimonials(limit?: number): Promise<Testimonial[]> {
  try {
    let path = `/api/testimonials?${POPULATE}&sort=publishedAt:desc`;
    if (limit) path += `&pagination[pageSize]=${limit}`;
    const res = await strapiGet<StrapiResponse<TestimonialAttributes>>({ path, tags: ['testimonials'] });
    return res.data.map(toTestimonial);
  } catch {
    return [];
  }
}

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await strapiGet<StrapiResponse<TestimonialAttributes>>({
      path: `/api/testimonials?${POPULATE}&filters[featured][$eq]=true&sort=publishedAt:desc&pagination[pageSize]=6`,
      tags: ['testimonials'],
    });
    return res.data.map(toTestimonial);
  } catch {
    return [];
  }
}
