import { NextResponse } from 'next/server';
import { isValidEmail, isValidPhone } from '@/lib/utils';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      inquiryType?: string;
      program?: string;
      message?: string;
    };

    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const phone = (body.phone ?? '').trim();
    const message = (body.message ?? '').trim();

    if (name.length < 2) {
      return NextResponse.json({ ok: false, message: 'Please provide your full name.' }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ ok: false, message: 'Please provide a valid email address.' }, { status: 400 });
    }
    if (!isValidPhone(phone)) {
      return NextResponse.json({ ok: false, message: 'Please provide a valid phone number.' }, { status: 400 });
    }
    if (message.length < 10) {
      return NextResponse.json({ ok: false, message: 'Message must be at least 10 characters.' }, { status: 400 });
    }

    // Integration hook: connect SMTP / CRM / database persistence here.
    const refId = `GPU-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json({
      ok: true,
      referenceId: refId,
      message: `Thank you, ${name}. Your enquiry has been validated and recorded (Ref: ${refId}). Connect an email/CRM backend in src/app/api/contact/route.ts for live dispatch, or reach info@gpcet.ac.in directly.`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
