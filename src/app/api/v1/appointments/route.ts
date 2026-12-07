import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

/**
 * POST /api/v1/appointments — receives the Book Appointment form (popup 522)
 * and the Contact form submissions. Persists to /data/appointments.log (JSONL).
 * The original site emailed these via Elementor Forms; this rebuild keeps a
 * local append-only log so nothing is lost while running locally.
 */
export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || '';
    let payload: Record<string, unknown> = {};
    if (contentType.includes('application/json')) {
      payload = await req.json();
    } else {
      const fd = await req.formData();
      fd.forEach((v, k) => { payload[k] = v; });
    }
    const record = { receivedAt: new Date().toISOString(), ...payload };
    const dir = path.join(process.cwd(), 'data');
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, 'appointments.log'), JSON.stringify(record) + '\n');
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 400 });
  }
}
