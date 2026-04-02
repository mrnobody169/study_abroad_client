import { strapiGet, strapiMediaUrl } from './client';
import type { StrapiResponse, SchoolAttributes, School } from '@/types';

const POPULATE = 'populate=*';

function toSchool(e: SchoolAttributes & { id: number }): School {
  return {
    id: e.id,
    name: e.name,
    nameKorean: e.nameKorean,
    slug: e.slug,
    type: e.type,
    tier: e.tier,
    city: e.city,
    province: e.province,
    description: e.description,
    tuitionFeeMin: e.tuitionFeeMin,
    tuitionFeeMax: e.tuitionFeeMax,
    topikRequirement: e.topikRequirement,
    gpaRequirement: e.gpaRequirement,
    scholarshipAvailable: e.scholarshipAvailable,
    scholarshipDetails: e.scholarshipDetails,
    websiteUrl: e.websiteUrl,
    applicationDeadlines: e.applicationDeadlines,
    logoUrl: strapiMediaUrl(e.logo?.url),
    galleryUrls: e.gallery?.map((img) => strapiMediaUrl(img.url)!).filter(Boolean),
    featured: e.featured,
    seo: e.seo,
  };
}

export async function getSchools(): Promise<School[]> {
  try {
    const res = await strapiGet<StrapiResponse<SchoolAttributes>>({
      path: `/api/schools?${POPULATE}&sort=name:asc`,
      tags: ['schools'],
    });
    return res.data.map(toSchool);
  } catch {
    return [];
  }
}

export async function getFeaturedSchools(): Promise<School[]> {
  try {
    const res = await strapiGet<StrapiResponse<SchoolAttributes>>({
      path: `/api/schools?${POPULATE}&filters[featured][$eq]=true&sort=name:asc`,
      tags: ['schools'],
    });
    return res.data.map(toSchool);
  } catch {
    return [];
  }
}

export async function getSchoolBySlug(slug: string): Promise<School | null> {
  try {
    const res = await strapiGet<StrapiResponse<SchoolAttributes>>({
      path: `/api/schools?${POPULATE}&filters[slug][$eq]=${slug}`,
      tags: ['schools', `school-${slug}`],
    });
    const entity = res.data[0];
    if (!entity) return null;
    return toSchool(entity);
  } catch {
    return null;
  }
}

export async function getSchoolSlugs(): Promise<string[]> {
  try {
    const res = await strapiGet<StrapiResponse<SchoolAttributes>>({
      path: '/api/schools?fields[0]=slug',
      tags: ['schools'],
    });
    return res.data.map((e) => e.slug);
  } catch {
    return [];
  }
}
