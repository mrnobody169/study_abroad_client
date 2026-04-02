import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import type { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const visaLabels: Record<string, string> = {
    'D4-1': 'Du học tiếng',
    'D2': 'Du học Đại học',
    'D4-7': 'Kỹ năng nghề',
    other: 'Khác',
  };

  return (
    <Card className="h-full">
      <CardBody>
        {testimonial.quote && (
          <blockquote className="text-slate-700 italic leading-relaxed mb-4">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>
        )}
        <div className="flex items-center gap-3 mt-auto">
          {testimonial.photoUrl ? (
            <img
              src={testimonial.photoUrl}
              alt={testimonial.studentName}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-lg">
              👤
            </div>
          )}
          <div>
            <p className="font-semibold text-sm text-slate-900">{testimonial.studentName}</p>
            <p className="text-xs text-slate-500">
              {testimonial.schoolName} · {testimonial.yearEnrolled}
            </p>
          </div>
          <Badge variant="success" className="ml-auto">
            {visaLabels[testimonial.visaType] || testimonial.visaType}
          </Badge>
        </div>
      </CardBody>
    </Card>
  );
}
