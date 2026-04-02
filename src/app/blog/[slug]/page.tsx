import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layouts/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LeadForm } from '@/components/features/LeadForm';
import { getArticleBySlug, getArticleSlugs } from '@/lib/api/articles';
import { buildMetadata } from '@/lib/seo/metadata';
import { JsonLd, articleSchema } from '@/lib/seo/schema';
import { formatDate } from '@/lib/utils/format';
import Link from 'next/link';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  return buildMetadata({
    seo: article.seo,
    fallbackTitle: article.title,
    fallbackDescription: article.excerpt,
    path: `/blog/${slug}`,
    ogImage: article.featuredImageUrl,
    article: {
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: article.author ? [article.author.name] : [],
      tags: article.tags.map((t) => t.name),
    },
  });
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <Container as="article" className="py-10">
      <JsonLd data={articleSchema(article)} />
      <Breadcrumb items={[
        { name: 'Blog', href: '/blog' },
        { name: article.title, href: `/blog/${article.slug}` },
      ]} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl leading-tight">{article.title}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-4 text-sm text-slate-500">
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              {article.readingTime && <span>· {article.readingTime} phút đọc</span>}
              {article.author && (
                <Link href={`/authors/${article.author.slug}`} className="flex items-center gap-2 hover:text-blue-600">
                  {article.author.avatarUrl && (
                    <img src={article.author.avatarUrl} alt={article.author.name} className="w-6 h-6 rounded-full" />
                  )}
                  <span>{article.author.name}</span>
                </Link>
              )}
            </div>
          </header>

          {article.featuredImageUrl && (
            <img src={article.featuredImageUrl} alt={article.title} className="w-full rounded-xl mb-8" />
          )}

          <div
            className="prose prose-slate prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: article.body }}
          />
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <div className="bg-blue-50 rounded-2xl p-6">
              <LeadForm source="blog" sourcePage={`/blog/${article.slug}`} compact />
            </div>
          </div>
        </aside>
      </div>
    </Container>
  );
}
