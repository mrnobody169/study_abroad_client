import Link from 'next/link';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import type { School } from '@/types';
import { formatUSD } from '@/lib/utils/format';

interface SchoolCardProps {
  school: School;
}

export function SchoolCard({ school }: SchoolCardProps) {
  const tierLabels: Record<string, string> = {
    sky: 'SKY',
    top10: 'Top 10',
    top30: 'Top 30',
    regional: 'Khu vực',
    'language-institute': 'Học viện ngôn ngữ',
  };

  return (
    <Link href={`/schools/${school.slug}`}>
      <Card className="h-full">
        <CardBody>
          <div className="flex items-start gap-4">
            {school.logoUrl ? (
              <img
                src={school.logoUrl}
                alt={`Logo ${school.name}`}
                className="w-14 h-14 rounded-lg object-contain border border-slate-100 shrink-0"
              />
            ) : (
              <div className="w-14 h-14 rounded-lg bg-blue-100 flex items-center justify-center text-2xl shrink-0">
                🏫
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-slate-900 truncate">{school.name}</h3>
                <Badge variant={school.type === 'public' ? 'info' : 'default'}>
                  {school.type === 'public' ? 'Công lập' : 'Tư thục'}
                </Badge>
              </div>
              {school.nameKorean && (
                <p className="text-sm text-slate-500 mt-0.5">{school.nameKorean}</p>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-slate-500">Khu vực</span>
              <p className="font-medium text-slate-800">{school.city}, {school.province}</p>
            </div>
            <div>
              <span className="text-slate-500">Xếp hạng</span>
              <p className="font-medium text-slate-800">{tierLabels[school.tier] || school.tier}</p>
            </div>
            <div>
              <span className="text-slate-500">Học phí/năm</span>
              <p className="font-medium text-slate-800">
                {formatUSD(school.tuitionFeeMin)} – {formatUSD(school.tuitionFeeMax)}
              </p>
            </div>
            <div>
              <span className="text-slate-500">Học bổng</span>
              <p className="font-medium text-slate-800">
                {school.scholarshipAvailable ? '✅ Có' : '❌ Không'}
              </p>
            </div>
          </div>
        </CardBody>
      </Card>
    </Link>
  );
}
