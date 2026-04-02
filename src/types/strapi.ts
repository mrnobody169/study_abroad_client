/**
 * Generic Strapi v5 response wrappers.
 *
 * Strapi v5 returns flat entities (no .attributes wrapper).
 * Media and relations are embedded directly.
 */

export interface StrapiImage {
  id: number;
  documentId: string;
  url: string;
  alternativeText: string | null;
  width: number;
  height: number;
  formats?: {
    thumbnail?: StrapiImageFormat;
    small?: StrapiImageFormat;
    medium?: StrapiImageFormat;
    large?: StrapiImageFormat;
  };
}

export interface StrapiImageFormat {
  url: string;
  width: number;
  height: number;
}

export interface StrapiMeta {
  pagination?: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

/** List response: data is a flat array of T */
export interface StrapiResponse<T> {
  data: (T & StrapiBaseEntity)[];
  meta: StrapiMeta;
}

/** Single response: data is a flat T */
export interface StrapiSingleResponse<T> {
  data: T & StrapiBaseEntity;
  meta: StrapiMeta;
}

/** Every Strapi v5 entity has these base fields */
export interface StrapiBaseEntity {
  id: number;
  documentId: string;
}

export interface StrapiTimestamps {
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}
