import type { Metadata } from 'next';
import { Container } from '@/components/layouts/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TestimonialCard } from '@/components/features/TestimonialCard';
import { getTestimonials } from '@/lib/api/testimonials';
import { buildMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: 'Câu chuyện thành công — Du học Hàn Quốc',
    fallbackDescription: 'Những câu chuyện thực tế từ học sinh đã đỗ visa và nhập học thành công tại Hàn Quốc.',
    path: '/success-stories',
  });
}

export default async function SuccessStoriesPage() {
  const testimonials = await getTestimonials();

  return (
    <Container as="section" className="py-10">
      <Breadcrumb items={[{ name: 'Câu chuyện thành công', href: '/success-stories' }]} />
      <div className="mt-6">
        <SectionHeading
          title="Câu chuyện thành công"
          subtitle="Học sinh đã tin tưởng và đạt được ước mơ du học Hàn Quốc"
        />
      </div>
      {testimonials.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      ) : (
        <p className="text-center text-slate-500 py-12">Câu chuyện thành công đang được cập nhật.</p>
      )}
    </Container>
  );
}
