import type { Metadata } from 'next';
import { Container } from '@/components/layouts/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LeadForm } from '@/components/features/LeadForm';
import { buildMetadata } from '@/lib/seo/metadata';
import { siteConfig } from '@/config/site';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: 'Liên hệ tư vấn du học Hàn Quốc',
    fallbackDescription: 'Liên hệ ngay để nhận tư vấn du học Hàn Quốc miễn phí. Đội ngũ chuyên gia sẵn sàng hỗ trợ bạn.',
    path: '/contact',
  });
}

export default function ContactPage() {
  return (
    <Container as="section" className="py-10">
      <Breadcrumb items={[{ name: 'Liên hệ', href: '/contact' }]} />
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Liên hệ tư vấn</h1>
          <p className="text-lg text-slate-600 mb-8">
            Để lại thông tin để nhận tư vấn miễn phí từ đội ngũ chuyên gia du học Hàn Quốc.
            Chúng tôi sẽ liên hệ bạn trong vòng 24 giờ.
          </p>
          <div className="space-y-4 text-slate-700">
            <div className="flex items-center gap-3">
              <span className="text-xl">📞</span>
              <a href={`tel:${siteConfig.phone}`} className="hover:text-blue-600 font-medium">{siteConfig.phone}</a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">✉️</span>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-blue-600">{siteConfig.email}</a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">📍</span>
              <span>{siteConfig.address}</span>
            </div>
          </div>
        </div>
        <div className="bg-blue-50 rounded-2xl p-8">
          <LeadForm source="contact" sourcePage="/contact" />
        </div>
      </div>
    </Container>
  );
}
