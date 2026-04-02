import { strapiGet } from './client';
import type { StrapiResponse, MajorAttributes, Major } from '@/types';

export async function getMajors(): Promise<Major[]> {
  try {
    const res = await strapiGet<StrapiResponse<MajorAttributes>>({
      path: '/api/majors?sort=createdAt:asc',
      tags: ['majors'],
    });
    return res.data.map((e) => ({
      id: e.id,
      name: e.name,
      slug: e.slug,
      description: e.description,
      category: e.category,
      averageTuition: e.averageTuition,
      careerProspects: e.careerProspects,
      seo: e.seo,
    }));
  } catch {
    return [];
  }
}
