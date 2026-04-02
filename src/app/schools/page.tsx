import type { Metadata } from 'next';
import { Container } from '@/components/layouts/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { SchoolCard } from '@/components/features/SchoolCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getSchools } from '@/lib/api/schools';
import { buildMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: 'Trường đại học & Học viện tại Hàn Quốc',
    fallbackDescription: 'Danh sách đầy đủ các trường đại học, học viện ngôn ngữ uy tín tại Hàn Quốc — học phí, yêu cầu, học bổng.',
    path: '/schools',
  });
}

export default async function SchoolsPage() {
  const schools = await getSchools();

  return (
    <Container as="section" className="py-10">
      <Breadcrumb items={[{ name: 'Trường học', href: '/schools' }]} />
      <div className="mt-6">
        <SectionHeading
          title="Trường đại học & Học viện tại Hàn Quốc"
          subtitle="So sánh học phí, yêu cầu đầu vào, và cơ hội học bổng"
        />
      </div>
      {schools.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {schools.map((school) => (
            <SchoolCard key={school.id} school={school} />
          ))}
        </div>
      ) : (
        <p className="text-center text-slate-500 py-12">Danh sách trường đang được cập nhật.</p>
      )}
    </Container>
  );
}
