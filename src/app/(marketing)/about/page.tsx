import type { Metadata } from 'next';
import { Container } from '@/components/layouts/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { TrustBar } from '@/components/features/TrustBar';
import { LeadForm } from '@/components/features/LeadForm';
import { buildMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: 'Về chúng tôi — Trung tâm tư vấn Du học Lê Lợi',
    fallbackDescription: 'Tìm hiểu về đội ngũ tư vấn, sứ mệnh và cam kết của Trung tâm tư vấn Du học Lê Lợi.',
    path: '/about',
  });
}

export default function AboutPage() {
  return (
    <>
      <Container as="section" className="py-10">
        <Breadcrumb items={[{ name: 'Về chúng tôi', href: '/about' }]} />
        <div className="mt-8 max-w-3xl">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6">Về chúng tôi</h1>
          <div className="prose prose-slate prose-lg">
            <p>
              Chúng tôi là Trung tâm tư vấn Du học Lê Lợi với đội ngũ tư vấn viên là cựu du học sinh,
              am hiểu sâu sắc về hệ thống giáo dục, quy trình visa, và đời sống thực tế tại Hàn Quốc.
            </p>
            <h2>Sứ mệnh</h2>
            <p>
              Cung cấp thông tin minh bạch, chính xác và dịch vụ tư vấn chuyên nghiệp,
              giúp mỗi học sinh và gia đình đưa ra quyết định du học đúng đắn.
            </p>
            <h2 id="team">Đội ngũ tư vấn</h2>
            <p>
              Tư vấn viên của chúng tôi đều sở hữu chứng chỉ TOPIK 5-6, từng sống và học tập tại Hàn Quốc ít nhất 4 năm,
              và đã hỗ trợ thành công hàng trăm hồ sơ du học sinh.
            </p>
          </div>
        </div>
      </Container>

      <TrustBar />

      <Container className="py-16">
        <div className="max-w-lg mx-auto bg-blue-50 rounded-2xl p-8">
          <LeadForm source="contact" sourcePage="/about" />
        </div>
      </Container>
    </>
  );
}
