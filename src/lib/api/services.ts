import { strapiGet, strapiMediaUrl } from './client';
import type { StrapiResponse, ServiceAttributes, Service } from '@/types';

function toService(e: ServiceAttributes & { id: number }): Service {
  return {
    id: e.id,
    title: e.title,
    slug: e.slug,
    shortDescription: e.shortDescription,
    body: e.body,
    icon: e.icon,
    featuredImageUrl: strapiMediaUrl(e.featuredImage?.url),
    order: e.order,
    seo: e.seo,
  };
}

export async function getServices(): Promise<Service[]> {
  try {
    const res = await strapiGet<StrapiResponse<ServiceAttributes>>({
      path: '/api/services?populate=*&sort=order:asc',
      tags: ['services'],
    });
    return res.data.map(toService);
  } catch {
    return [];
  }
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  try {
    const res = await strapiGet<StrapiResponse<ServiceAttributes>>({
      path: `/api/services?populate=*&filters[slug][$eq]=${slug}`,
      tags: ['services', `service-${slug}`],
    });
    const entity = res.data[0];
    if (!entity) return null;
    return toService(entity);
  } catch {
    return null;
  }
}
