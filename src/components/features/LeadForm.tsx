'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import type { LeadSource } from '@/types';

interface LeadFormProps {
  source: LeadSource;
  sourcePage?: string;
  title?: string;
  compact?: boolean;
}

export function LeadForm({
  source,
  sourcePage,
  title = 'Đăng ký tư vấn miễn phí',
  compact = false,
}: LeadFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.currentTarget);
    const body = {
      fullName: formData.get('fullName') as string,
      phone: formData.get('phone') as string,
      email: (formData.get('email') as string) || undefined,
      message: (formData.get('message') as string) || undefined,
      source,
      sourcePage,
    };

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Submit failed');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="text-lg font-semibold text-slate-900">Đã gửi thành công!</h3>
        <p className="text-sm text-slate-600 mt-1">Chúng tôi sẽ liên hệ bạn trong vòng 24 giờ.</p>
      </div>
    );
  }

  return (
    <div>
      {title && <h3 className="text-lg font-semibold text-slate-900 mb-4">{title}</h3>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="lead-name"
          name="fullName"
          label="Họ và tên *"
          placeholder="Nguyễn Văn A"
          required
        />
        <Input
          id="lead-phone"
          name="phone"
          label="Số điện thoại *"
          placeholder="0912 345 678"
          type="tel"
          required
        />
        {!compact && (
          <>
            <Input
              id="lead-email"
              name="email"
              label="Email"
              placeholder="email@example.com"
              type="email"
            />
            <Textarea
              id="lead-message"
              name="message"
              label="Nội dung cần tư vấn"
              placeholder="Bạn quan tâm đến chương trình du học nào?"
            />
          </>
        )}
        <Button type="submit" size="lg" className="w-full" disabled={status === 'loading'}>
          {status === 'loading' ? 'Đang gửi...' : 'Gửi yêu cầu tư vấn'}
        </Button>
        {status === 'error' && (
          <p className="text-sm text-red-600 text-center">Có lỗi xảy ra. Vui lòng thử lại.</p>
        )}
      </form>
    </div>
  );
}
