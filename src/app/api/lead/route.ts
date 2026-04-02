import { NextResponse } from 'next/server';
import { submitLead } from '@/lib/api/leads';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.fullName || !body.phone) {
      return NextResponse.json(
        { error: 'Họ tên và số điện thoại là bắt buộc.' },
        { status: 400 }
      );
    }

    // Phone validation (Vietnam format)
    const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
    if (!phoneRegex.test(body.phone.replace(/\s/g, ''))) {
      return NextResponse.json(
        { error: 'Số điện thoại không hợp lệ.' },
        { status: 400 }
      );
    }

    await submitLead({
      fullName: body.fullName,
      phone: body.phone.replace(/\s/g, ''),
      email: body.email || undefined,
      message: body.message || undefined,
      desiredService: body.desiredService || undefined,
      desiredSchool: body.desiredSchool || undefined,
      currentGPA: body.currentGPA || undefined,
      source: body.source || 'homepage',
      sourcePage: body.sourcePage || '/',
    });

    // TODO: Add webhook to CRM (Bitrix24/HubSpot) here
    // TODO: Add Telegram notification here

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Lead API]', error);
    return NextResponse.json(
      { error: 'Có lỗi xảy ra. Vui lòng thử lại sau.' },
      { status: 500 }
    );
  }
}
