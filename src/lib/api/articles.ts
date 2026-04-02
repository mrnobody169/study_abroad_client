import { strapiGet, strapiMediaUrl } from './client';
import type { StrapiResponse, ArticleAttributes, Article } from '@/types';

const POPULATE = 'populate=*';

function toArticle(e: ArticleAttributes & { id: number }): Article {
  return {
    id: e.id,
    title: e.title,
    slug: e.slug,
    excerpt: e.excerpt,
    body: e.body,
    type: e.type,
    featuredImageUrl: strapiMediaUrl(e.featuredImage?.url),
    author: e.author
      ? {
          name: e.author.name,
          slug: e.author.slug,
          avatarUrl: strapiMediaUrl(e.author.avatar?.url),
          role: e.author.role,
        }
      : undefined,
    categories: e.categories?.map((c) => ({ name: c.name, slug: c.slug })) ?? [],
    tags: e.tags?.map((t) => ({ name: t.name, slug: t.slug })) ?? [],
    readingTime: e.readingTime,
    featured: e.featured,
    publishedAt: e.publishedAt ?? e.createdAt,
    updatedAt: e.updatedAt,
    seo: e.seo,
  };
}

export async function getArticles(params?: { type?: string; limit?: number }): Promise<Article[]> {
  try {
    let path = `/api/articles?${POPULATE}&sort=publishedAt:desc`;
    if (params?.type) path += `&filters[type][$eq]=${params.type}`;
    if (params?.limit) path += `&pagination[pageSize]=${params.limit}`;
    const res = await strapiGet<StrapiResponse<ArticleAttributes>>({ path, tags: ['articles'] });
    return res.data.map(toArticle);
  } catch {
    return [];
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  try {
    const res = await strapiGet<StrapiResponse<ArticleAttributes>>({
      path: `/api/articles?${POPULATE}&filters[slug][$eq]=${slug}`,
      tags: ['articles', `article-${slug}`],
    });
    const entity = res.data[0];
    if (!entity) return null;
    return toArticle(entity);
  } catch {
    return null;
  }
}

export async function getArticleSlugs(): Promise<string[]> {
  try {
    const res = await strapiGet<StrapiResponse<ArticleAttributes>>({
      path: '/api/articles?fields[0]=slug',
      tags: ['articles'],
    });
    return res.data.map((e) => e.slug);
  } catch {
    return [];
  }
}
