import type { Metadata } from 'next';
import { Container } from '@/components/layouts/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getMajors } from '@/lib/api/majors';
import { buildMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: 'Ngành học tại Hàn Quốc',
    fallbackDescription: 'Danh sách các ngành học hot nhất tại Hàn Quốc, cơ hội việc làm và triển vọng nghề nghiệp.',
    path: '/majors',
  });
}

export default async function MajorsPage() {
  const majors = await getMajors();

  return (
    <Container as="section" className="py-10">
      <Breadcrumb items={[{ name: 'Ngành học', href: '/majors' }]} />
      <div className="mt-6">
        <SectionHeading
          title="Ngành học tại Hàn Quốc"
          subtitle="Khám phá các ngành học dẫn đầu xu hướng và triển vọng nghề nghiệp rộng mở."
        />
      </div>
      {majors.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
           {majors.map((major) => (
             <div key={major.id} className="p-6 bg-white rounded-xl border border-slate-200 hover:shadow-lg transition-shadow">
               <h3 className="text-xl font-bold text-slate-900 mb-2">{major.name}</h3>
               <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full mb-4">
                 {major.category}
               </span>
               <p className="text-sm text-slate-600 line-clamp-3 mb-4">{major.description}</p>
               {major.averageTuition && (
                 <p className="text-sm font-medium text-slate-800 mb-2">Học phí: ${major.averageTuition}/năm</p>
               )}
               {major.careerProspects && (
                 <p className="text-sm text-slate-600"><span className="font-semibold text-slate-800">Cơ hội việc làm:</span> {major.careerProspects}</p>
               )}
             </div>
           ))}
        </div>
      ) : (
        <p className="text-center text-slate-500 py-12">Danh sách ngành học đang được cập nhật.</p>
      )}
    </Container>
  );
}
