import { strapiGet } from './client';
import type { StrapiResponse, FAQAttributes, FAQ } from '@/types';

export async function getFAQs(category?: string): Promise<FAQ[]> {
  try {
    let path = '/api/faqs?sort=order:asc';
    if (category) path += `&filters[category][$eq]=${category}`;
    const res = await strapiGet<StrapiResponse<FAQAttributes>>({ path, tags: ['faqs'] });
    return res.data.map((e) => ({
      id: e.id,
      question: e.question,
      answer: e.answer,
      category: e.category,
      order: e.order,
    }));
  } catch {
    return [];
  }
}
