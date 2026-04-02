import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layouts/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getArticles } from '@/lib/api/articles';
import { buildMetadata } from '@/lib/seo/metadata';
import { formatDate } from '@/lib/utils/format';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: 'Hướng dẫn chi tiết du học Hàn Quốc',
    fallbackDescription: 'Tổng hợp các bài hướng dẫn A-Z về thủ tục visa, chứng minh tài chính và quy trình du học Hàn Quốc.',
    path: '/guides',
  });
}

export default async function GuidesPage() {
  // Filter for top-level 'guide' articles
  const articles = await getArticles({ type: 'guide' });

  return (
    <Container as="section" className="py-10">
      <Breadcrumb items={[{ name: 'Hướng dẫn', href: '/guides' }]} />
      <div className="mt-6">
        <SectionHeading
          title="Hướng dẫn chi tiết"
          subtitle="Cẩm nang A-Z từng bước cho hành trình du học Hàn Quốc"
        />
      </div>
      {articles.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link key={article.id} href={`/blog/${article.slug}`}>
              <article className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow h-full">
                {article.featuredImageUrl && (
                  <img src={article.featuredImageUrl} alt={article.title} className="w-full h-48 object-cover" loading="lazy" />
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                  </div>
                  <h2 className="font-semibold text-slate-900 mb-2 line-clamp-2">{article.title}</h2>
                  <p className="text-sm text-slate-600 line-clamp-3">{article.excerpt}</p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-center text-slate-500 py-12">Bài hướng dẫn đang được cập nhật.</p>
      )}
    </Container>
  );
}
