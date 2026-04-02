import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layouts/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LeadForm } from '@/components/features/LeadForm';
import { getServiceBySlug } from '@/lib/api/services';
import { buildMetadata } from '@/lib/seo/metadata';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    seo: service.seo,
    fallbackTitle: `${service.title} — Du học Hàn Quốc`,
    fallbackDescription: service.shortDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <Container as="article" className="py-10">
      <Breadcrumb items={[
        { name: 'Dịch vụ', href: '/services' },
        { name: service.title, href: `/services/${slug}` },
      ]} />
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">{service.title}</h1>
          <p className="text-lg text-slate-600 mb-8">{service.shortDescription}</p>
          <div className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: service.body }} />
        </div>
        <aside>
          <div className="sticky top-24 bg-blue-50 rounded-2xl p-6">
            <LeadForm source="service-page" sourcePage={`/services/${slug}`} compact />
          </div>
        </aside>
      </div>
    </Container>
  );
}
