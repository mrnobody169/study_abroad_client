import type { Metadata } from 'next';
import { HeroSection } from '@/components/features/HeroSection';
import { TrustBar } from '@/components/features/TrustBar';
import { Container } from '@/components/layouts/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SchoolCard } from '@/components/features/SchoolCard';
import { TestimonialCard } from '@/components/features/TestimonialCard';
import { FAQAccordion } from '@/components/features/FAQAccordion';
import { LeadForm } from '@/components/features/LeadForm';
import { Button } from '@/components/ui/Button';
import { getFeaturedSchools } from '@/lib/api/schools';
import { getFeaturedTestimonials } from '@/lib/api/testimonials';
import { getArticles } from '@/lib/api/articles';
import { getFAQs } from '@/lib/api/faqs';
import { getServices } from '@/lib/api/services';
import { siteConfig } from '@/config/site';
import { formatDate } from '@/lib/utils/format';
import Link from 'next/link';
import { JsonLd, faqSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: `${siteConfig.name} — Tư vấn du học Hàn Quốc uy tín`,
  description: siteConfig.description,
  alternates: { canonical: siteConfig.url },
};

export default async function HomePage() {
  const [schools, testimonials, articles, faqs, services] = await Promise.all([
    getFeaturedSchools(),
    getFeaturedTestimonials(),
    getArticles({ limit: 3 }),
    getFAQs(),
    getServices(),
  ]);

  return (
    <>
      {/* ===== HERO ===== */}
      <HeroSection
        title="Khởi đầu hành trình du học Hàn Quốc cùng chuyên gia"
        subtitle="Tư vấn chọn trường, hỗ trợ visa, chứng minh tài chính — đồng hành từ bước đầu tiên đến ngày nhập học thành công."
        stats={[
          { value: '500+', label: 'Học sinh đã đỗ' },
          { value: '98%', label: 'Tỷ lệ đậu Visa' },
          { value: '50+', label: 'Trường đối tác' },
          { value: '5+', label: 'Năm kinh nghiệm' },
        ]}
      />

      {/* ===== TRUST BAR ===== */}
      <TrustBar />

      {/* ===== SERVICES ===== */}
      <section className="py-16 lg:py-20">
        <Container>
          <SectionHeading
            title="Dịch vụ của chúng tôi"
            subtitle="Hỗ trợ toàn diện cho mọi nhu cầu du học Hàn Quốc"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.length > 0
              ? services.map((service) => (
                  <Link key={service.id} href={`/services/${service.slug}`}>
                    <div className="p-6 bg-white rounded-xl border border-slate-200 hover:shadow-lg transition-shadow h-full">
                      <div className="text-3xl mb-3">{service.icon || '📌'}</div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">{service.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{service.shortDescription}</p>
                    </div>
                  </Link>
                ))
              : /* Fallback when CMS is not connected */
                [
                  { icon: '🎓', title: 'Du học tiếng Hàn (D4-1)', desc: 'Chương trình học tiếng tại các học viện ngôn ngữ uy tín, chuẩn bị nền tảng cho du học bậc cao hơn.' },
                  { icon: '🏛️', title: 'Du học Đại học & Cao học', desc: 'Tư vấn chọn trường, ngành phù hợp với năng lực và định hướng nghề nghiệp.' },
                  { icon: '📋', title: 'Hỗ trợ Visa & Hồ sơ', desc: 'Chuẩn bị hồ sơ visa chặt chẽ, tối ưu tỷ lệ đậu ngay từ lần nộp đầu tiên.' },
                  { icon: '💰', title: 'Chứng minh tài chính', desc: 'Tư vấn phương án chứng minh tài chính phù hợp với hoàn cảnh gia đình.' },
                  { icon: '🏫', title: 'Tư vấn chọn trường', desc: 'So sánh chi tiết trường phù hợp theo GPA, ngân sách, vùng miền.' },
                  { icon: '🎯', title: 'Học bổng', desc: 'Hỗ trợ tìm kiếm và nộp hồ sơ xin học bổng tại các trường đại học Hàn Quốc.' },
                ].map((s) => (
                  <div key={s.title} className="p-6 bg-white rounded-xl border border-slate-200 hover:shadow-lg transition-shadow h-full">
                    <div className="text-3xl mb-3">{s.icon}</div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{s.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
          </div>
        </Container>
      </section>

      {/* ===== FEATURED SCHOOLS ===== */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <Container>
          <SectionHeading
            title="Trường đối tác nổi bật"
            subtitle="Các trường đại học và học viện uy tín hàng đầu Hàn Quốc"
          />
          {schools.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {schools.map((school) => (
                <SchoolCard key={school.id} school={school} />
              ))}
            </div>
          ) : (
            <p className="text-center text-slate-500">Sắp cập nhật danh sách trường đối tác.</p>
          )}
          <div className="mt-10 text-center">
            <Button href="/schools" variant="outline">
              Xem tất cả trường học →
            </Button>
          </div>
        </Container>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-16 lg:py-20">
        <Container>
          <SectionHeading
            title="Câu chuyện thành công"
            subtitle="Học sinh đã tin tưởng và đỗ visa, nhập học thành công"
          />
          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          ) : (
            <p className="text-center text-slate-500">Sắp cập nhật câu chuyện thành công.</p>
          )}
          <div className="mt-10 text-center">
            <Button href="/success-stories" variant="outline">
              Xem thêm câu chuyện →
            </Button>
          </div>
        </Container>
      </section>

      {/* ===== LATEST ARTICLES ===== */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <Container>
          <SectionHeading
            title="Bài viết mới nhất"
            subtitle="Cẩm nang, hướng dẫn và tin tức du học Hàn Quốc"
          />
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <Link key={article.id} href={`/blog/${article.slug}`}>
                  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow h-full">
                    {article.featuredImageUrl && (
                      <img src={article.featuredImageUrl} alt={article.title} className="w-full h-48 object-cover" />
                    )}
                    <div className="p-5">
                      <p className="text-xs text-slate-500 mb-2">{formatDate(article.publishedAt)}</p>
                      <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">{article.title}</h3>
                      <p className="text-sm text-slate-600 line-clamp-3">{article.excerpt}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-slate-500">Sắp cập nhật bài viết.</p>
          )}
          <div className="mt-10 text-center">
            <Button href="/blog" variant="outline">
              Xem tất cả bài viết →
            </Button>
          </div>
        </Container>
      </section>

      {/* ===== FAQ + LEAD FORM ===== */}
      <section className="py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* FAQ */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Câu hỏi thường gặp</h2>
              {faqs.length > 0 ? (
                <>
                  <JsonLd data={faqSchema(faqs)} />
                  <FAQAccordion faqs={faqs} />
                </>
              ) : (
                <FAQAccordion
                  faqs={[
                    { id: 1, question: 'Chi phí du học Hàn Quốc trung bình bao nhiêu?', answer: 'Chi phí trung bình từ 5.000 - 10.000 USD/năm cho chương trình ngôn ngữ, và 3.000 - 8.000 USD/năm cho đại học (chưa tính học bổng).', category: 'general', order: 1 },
                    { id: 2, question: 'Cần TOPIK bao nhiêu để du học đại học?', answer: 'Hầu hết trường yêu cầu TOPIK 3-4 cho chương trình tiếng Hàn. Một số chương trình tiếng Anh không yêu cầu TOPIK.', category: 'general', order: 2 },
                    { id: 3, question: 'Thời gian xử lý visa mất bao lâu?', answer: 'Thông thường từ 2-4 tuần kể từ khi nộp đầy đủ hồ sơ tại Đại sứ quán/Lãnh sự quán.', category: 'general', order: 3 },
                    { id: 4, question: 'Có được làm thêm khi du học Hàn Quốc không?', answer: 'Du học sinh có visa D4-1 hoặc D2 được phép làm thêm tối đa 20 giờ/tuần trong kỳ học và toàn thời gian trong kỳ nghỉ, với điều kiện đạt TOPIK 4 trở lên.', category: 'general', order: 4 },
                  ]}
                />
              )}
              <div className="mt-6">
                <Button href="/faq" variant="ghost">
                  Xem tất cả câu hỏi →
                </Button>
              </div>
            </div>

            {/* Lead Form */}
            <div className="bg-blue-50 rounded-2xl p-8">
              <LeadForm source="homepage" sourcePage="/" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
