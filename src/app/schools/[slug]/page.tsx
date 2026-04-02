import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layouts/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Badge } from '@/components/ui/Badge';
import { LeadForm } from '@/components/features/LeadForm';
import { Button } from '@/components/ui/Button';
import { getSchoolBySlug, getSchoolSlugs } from '@/lib/api/schools';
import { buildMetadata } from '@/lib/seo/metadata';
import { JsonLd, schoolSchema } from '@/lib/seo/schema';
import { formatUSD } from '@/lib/utils/format';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getSchoolSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const school = await getSchoolBySlug(slug);
  if (!school) return {};
  return buildMetadata({
    seo: school.seo,
    fallbackTitle: `${school.name} — Du học Hàn Quốc`,
    fallbackDescription: `Thông tin chi tiết về ${school.name}: học phí, yêu cầu đầu vào, học bổng, ngành học.`,
    path: `/schools/${slug}`,
    ogImage: school.logoUrl,
  });
}

export default async function SchoolDetailPage({ params }: Props) {
  const { slug } = await params;
  const school = await getSchoolBySlug(slug);
  if (!school) notFound();

  return (
    <Container as="article" className="py-10">
      <JsonLd data={schoolSchema(school)} />
      <Breadcrumb items={[
        { name: 'Trường học', href: '/schools' },
        { name: school.name, href: `/schools/${school.slug}` },
      ]} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          <div className="flex items-start gap-4 mb-6">
            {school.logoUrl ? (
              <img src={school.logoUrl} alt={`Logo ${school.name}`} className="w-20 h-20 rounded-xl object-contain border" />
            ) : (
              <div className="w-20 h-20 rounded-xl bg-blue-100 flex items-center justify-center text-4xl">🏫</div>
            )}
            <div>
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{school.name}</h1>
              {school.nameKorean && <p className="text-lg text-slate-500 mt-1">{school.nameKorean}</p>}
              <div className="flex gap-2 mt-2">
                <Badge variant={school.type === 'public' ? 'info' : 'default'}>
                  {school.type === 'public' ? 'Công lập' : 'Tư thục'}
                </Badge>
                <Badge>{school.city}, {school.province}</Badge>
              </div>
            </div>
          </div>

          <p className="text-slate-700 leading-relaxed mb-8">{school.description}</p>

          {/* Key facts table */}
          <div className="bg-slate-50 rounded-xl p-6 mb-8">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Thông tin chính</h2>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-slate-500">Học phí/năm</dt>
                <dd className="font-medium text-slate-900">{formatUSD(school.tuitionFeeMin)} – {formatUSD(school.tuitionFeeMax)}</dd>
              </div>
              {school.topikRequirement && (
                <div>
                  <dt className="text-sm text-slate-500">Yêu cầu TOPIK</dt>
                  <dd className="font-medium text-slate-900">TOPIK {school.topikRequirement}+</dd>
                </div>
              )}
              {school.gpaRequirement && (
                <div>
                  <dt className="text-sm text-slate-500">Yêu cầu GPA</dt>
                  <dd className="font-medium text-slate-900">{school.gpaRequirement}+</dd>
                </div>
              )}
              <div>
                <dt className="text-sm text-slate-500">Học bổng</dt>
                <dd className="font-medium text-slate-900">{school.scholarshipAvailable ? '✅ Có' : '❌ Không'}</dd>
              </div>
            </dl>
          </div>

          {school.scholarshipDetails && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-slate-900 mb-3">Chi tiết học bổng</h2>
              <p className="text-slate-700 leading-relaxed">{school.scholarshipDetails}</p>
            </div>
          )}

          {school.websiteUrl && (
            <Button href={school.websiteUrl} variant="outline" size="sm">
              Trang web chính thức ↗
            </Button>
          )}
        </div>

        {/* Sidebar: Lead Form */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 bg-blue-50 rounded-2xl p-6">
            <LeadForm
              source="school-page"
              sourcePage={`/schools/${school.slug}`}
              title={`Tư vấn về ${school.name}`}
              compact
            />
          </div>
        </aside>
      </div>
    </Container>
  );
}
