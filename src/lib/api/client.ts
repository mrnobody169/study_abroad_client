/**
 * Strapi API client — base fetch wrapper.
 *
 * All CMS data fetching goes through this module.
 * - Injects the API token for authenticated reads.
 * - Supports ISR revalidation via Next.js `next.revalidate`.
 * - Returns typed results.
 */

import { strapiConfig } from '@/config/site';

interface FetchOptions {
  /** Strapi REST API path, e.g. '/api/schools' */
  path: string;
  /** URLSearchParams-style query params */
  params?: Record<string, string>;
  /** ISR revalidation interval in seconds. Default: 3600 (1 hour). 0 = no cache. */
  revalidate?: number;
  /** Next.js cache tags for on-demand revalidation */
  tags?: string[];
}

export async function strapiGet<T>(options: FetchOptions): Promise<T> {
  const { path, params, revalidate = 3600, tags } = options;

  const url = new URL(path, strapiConfig.apiUrl);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }

  const res = await fetch(url.toString(), {
    headers: {
      'Content-Type': 'application/json',
      ...(strapiConfig.apiToken
        ? { Authorization: `Bearer ${strapiConfig.apiToken}` }
        : {}),
    },
    next: {
      revalidate,
      tags,
    },
  });

  if (!res.ok) {
    console.error(`[Strapi] ${res.status} on ${url.pathname}`);
    throw new Error(`Strapi API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

export async function strapiPost<T>(path: string, body: unknown): Promise<T> {
  const url = new URL(path, strapiConfig.apiUrl);

  const res = await fetch(url.toString(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(strapiConfig.apiToken
        ? { Authorization: `Bearer ${strapiConfig.apiToken}` }
        : {}),
    },
    body: JSON.stringify({ data: body }),
  });

  if (!res.ok) {
    console.error(`[Strapi POST] ${res.status} on ${url.pathname}`);
    throw new Error(`Strapi API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

/**
 * Helper: resolve Strapi media URL (handles relative & absolute)
 */
export function strapiMediaUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  if (url.startsWith('http')) return url;
  return `${strapiConfig.apiUrl}${url}`;
}
