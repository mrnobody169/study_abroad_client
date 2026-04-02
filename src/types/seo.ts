/** SEO metadata — reusable component attached to any content type */

export interface SEOMetadata {
  metaTitle: string;
  metaDescription: string;
  canonicalURL?: string;
  ogImage?: string;
  noIndex?: boolean;
  noFollow?: boolean;
  focusKeyword?: string;
  structuredData?: string; // raw JSON-LD override
}
