import type { Metadata } from 'next';
import { Container } from '@/components/layouts/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { FAQAccordion } from '@/components/features/FAQAccordion';
import { getFAQs } from '@/lib/api/faqs';
import { buildMetadata } from '@/lib/seo/metadata';
import { JsonLd, faqSchema } from '@/lib/seo/schema';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: 'Câu hỏi thường gặp — Du học Hàn Quốc',
    fallbackDescription: 'Giải đáp các câu hỏi phổ biến về du học Hàn Quốc: chi phí, visa, TOPIK, làm thêm, và nhiều hơn.',
    path: '/faq',
  });
}

export default async function FAQPage() {
  const faqs = await getFAQs();

  const displayFaqs = faqs.length > 0
    ? faqs
    : [
        { id: 1, question: 'Chi phí du học Hàn Quốc trung bình bao nhiêu?', answer: 'Chi phí trung bình từ 5.000 - 10.000 USD/năm cho chương trình ngôn ngữ, và 3.000 - 8.000 USD/năm cho đại học.', category: 'chi-phi', order: 1 },
        { id: 2, question: 'Cần TOPIK bao nhiêu để du học đại học?', answer: 'Hầu hết trường yêu cầu TOPIK 3-4 cho chương trình tiếng Hàn. Một số chương trình tiếng Anh không yêu cầu TOPIK.', category: 'yeu-cau', order: 2 },
        { id: 3, question: 'Thời gian xử lý visa mất bao lâu?', answer: 'Thông thường từ 2-4 tuần kể từ khi nộp đầy đủ hồ sơ.', category: 'visa', order: 3 },
        { id: 4, question: 'Có được làm thêm khi du học không?', answer: 'Du học sinh có visa D4-1 hoặc D2 được phép làm thêm tối đa 20 giờ/tuần trong kỳ học.', category: 'cuoc-song', order: 4 },
        { id: 5, question: 'Chứng minh tài chính cần bao nhiêu?', answer: 'Tùy chương trình, thường yêu cầu sổ tiết kiệm 10.000-20.000 USD đóng băng ít nhất 3-6 tháng.', category: 'tai-chinh', order: 5 },
      ];

  return (
    <Container as="section" className="py-10">
      <Breadcrumb items={[{ name: 'FAQ', href: '/faq' }]} />
      <div className="mt-8 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 text-center mb-8">Câu hỏi thường gặp</h1>
        <JsonLd data={faqSchema(displayFaqs)} />
        <FAQAccordion faqs={displayFaqs} />
      </div>
    </Container>
  );
}
