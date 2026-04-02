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
    fallbackTitle: 'Blog — Cẩm nang du học Hàn Quốc',
    fallbackDescription: 'Bài viết, hướng dẫn và tin tức mới nhất về du học Hàn Quốc: visa, chi phí, trường học, cuộc sống.',
    path: '/blog',
  });
}

export default async function BlogPage() {
  const articles = await getArticles();

  return (
    <Container as="section" className="py-10">
      <Breadcrumb items={[{ name: 'Blog', href: '/blog' }]} />
      <div className="mt-6">
        <SectionHeading
          title="Cẩm nang du học Hàn Quốc"
          subtitle="Hướng dẫn chi tiết, tin tức và kinh nghiệm thực tế"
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
                    {article.readingTime && <span>· {article.readingTime} phút đọc</span>}
                  </div>
                  <h2 className="font-semibold text-slate-900 mb-2 line-clamp-2">{article.title}</h2>
                  <p className="text-sm text-slate-600 line-clamp-3">{article.excerpt}</p>
                  {article.author && (
                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                      {article.author.avatarUrl && (
                        <img src={article.author.avatarUrl} alt={article.author.name} className="w-6 h-6 rounded-full" />
                      )}
                      <span className="text-xs text-slate-500">{article.author.name}</span>
                    </div>
                  )}
                </div>
              </article>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-center text-slate-500 py-12">Bài viết đang được cập nhật.</p>
      )}
    </Container>
  );
}
