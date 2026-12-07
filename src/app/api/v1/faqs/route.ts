import { NextResponse } from 'next/server';
import { home } from '@/lib/site';

/** GET /api/v1/faqs — the five homepage FAQs, verbatim. */
export async function GET() {
  const acc = home.sections.find((s) => s.type === 'accordion');
  const faqs = acc && acc.type === 'accordion' ? acc.items : [];
  return NextResponse.json({ count: faqs.length, faqs });
}
