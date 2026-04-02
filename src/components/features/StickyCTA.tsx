'use client';

import { Button } from '@/components/ui/Button';

export function StickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-t border-slate-200 py-3 px-4 lg:hidden">
      <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
        <a
          href="tel:0123456789"
          className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-600"
        >
          <span>📞</span> Gọi ngay
        </a>
        <Button href="/contact" size="sm">
          Tư vấn miễn phí
        </Button>
      </div>
    </div>
  );
}
