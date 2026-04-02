import { Container } from '@/components/layouts/Container';
import { Button } from '@/components/ui/Button';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  stats?: { value: string; label: string }[];
}

export function HeroSection({
  title,
  subtitle,
  ctaText = 'Tư vấn miễn phí',
  ctaHref = '/contact',
  secondaryCtaText = 'Khám phá trường học',
  secondaryCtaHref = '/schools',
  stats,
}: HeroSectionProps) {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      <Container className="relative py-20 lg:py-28">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
            {title}
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-blue-100 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={ctaHref} size="lg" variant="secondary" className="bg-white text-blue-700 hover:bg-blue-50">
              {ctaText}
            </Button>
            <Button href={secondaryCtaHref} size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10">
              {secondaryCtaText}
            </Button>
          </div>
        </div>

        {stats && stats.length > 0 && (
          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-extrabold text-white">{stat.value}</div>
                <div className="mt-1 text-sm text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
