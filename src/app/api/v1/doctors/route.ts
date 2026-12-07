import { NextResponse } from 'next/server';
import { site } from '@/lib/site';

/** GET /api/v1/doctors — the two consultants, verbatim from their profile pages. */
export async function GET() {
  const doctors = [
    {
      slug: 'dr-harshitha-garapati',
      name: 'Dr. Harshitha Garapati',
      title: 'BDS, MDS Conservative Dentistry & Endodontics',
      role: 'Restorative Dentist & Endodontist',
      image: '/wp-content/uploads/2026/07/WhatsAppImage2026-07-09at14.25.10-576x1024.jpeg',
      url: 'https://cognident.in/dr-harshitha-garapati/',
      profile: site.pages['dr-harshitha-garapati'],
    },
    {
      slug: 'dr-siva-anoop-yella',
      name: 'Dr. Siva Anoop Yella',
      title: 'MBBS, MD Psychiatry (Osm.)',
      role: 'Consultant Psychiatrist, Mental Health Therapist',
      image: '/wp-content/uploads/2026/08/WhatsAppImage2026-08-07at12.04.51.jpeg',
      url: 'https://cognident.in/dr-siva-anoop-yella/',
      profile: site.pages['dr-siva-anoop-yella'],
    },
  ];
  return NextResponse.json({ count: doctors.length, doctors });
}
