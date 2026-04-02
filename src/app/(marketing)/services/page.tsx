import type { Metadata } from 'next';
import { Container } from '@/components/layouts/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getServices } from '@/lib/api/services';
import { buildMetadata } from '@/lib/seo/metadata';
import Link from 'next/link';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: 'Dịch vụ tư vấn du học Hàn Quốc',
    fallbackDescription: 'Dịch vụ tư vấn chọn trường, hỗ trợ visa, chứng minh tài chính, và hỗ trợ toàn diện cho du học sinh.',
    path: '/services',
  });
}

export default async function ServicesPage() {
  const services = await getServices();

  const fallbackServices = [
    { slug: 'du-hoc-tieng-han-d4-1', icon: '🎓', title: 'Du học tiếng Hàn (D4-1)', shortDescription: 'Chương trình học tiếng tại các học viện ngôn ngữ uy tín.' },
    { slug: 'du-hoc-dai-hoc', icon: '🏛️', title: 'Du học Đại học & Cao học', shortDescription: 'Tư vấn chọn trường và ngành phù hợp.' },
    { slug: 'ho-tro-visa', icon: '📋', title: 'Hỗ trợ Visa & Hồ sơ', shortDescription: 'Chuẩn bị hồ sơ visa chặt chẽ.' },
    { slug: 'chung-minh-tai-chinh', icon: '💰', title: 'Chứng minh tài chính', shortDescription: 'Tư vấn phương án chứng minh tài chính.' },
  ];

  const items = services.length > 0
    ? services.map((s) => ({ slug: s.slug, icon: s.icon || '📌', title: s.title, shortDescription: s.shortDescription }))
    : fallbackServices;

  return (
    <Container as="section" className="py-10">
      <Breadcrumb items={[{ name: 'Dịch vụ', href: '/services' }]} />
      <div className="mt-6">
        <SectionHeading title="Dịch vụ tư vấn du học" subtitle="Hỗ trợ toàn diện từ chọn trường đến nhập học" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {items.map((service) => (
          <Link key={service.slug} href={`/services/${service.slug}`}>
            <div className="p-8 bg-white rounded-xl border border-slate-200 hover:shadow-lg transition-shadow h-full">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h2 className="text-xl font-semibold text-slate-900 mb-2">{service.title}</h2>
              <p className="text-slate-600 leading-relaxed">{service.shortDescription}</p>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
