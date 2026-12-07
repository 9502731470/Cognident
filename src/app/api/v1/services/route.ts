import { NextResponse } from 'next/server';
import { site, allPosts } from '@/lib/site';

/**
 * GET /api/v1/services — dental + psychiatry services from the audited content.
 */
export async function GET() {
  const services = [
    ...Object.entries(site.servicePages).map(([slug, p]) => ({
      slug,
      category: slug.startsWith('dental') ? 'dental' : 'psychiatry',
      url: p.url,
      title: p.meta.title,
      description: p.meta.description,
    })),
    ...Object.entries(site.treatmentPages).map(([slug, p]) => ({
      slug,
      category: 'dental',
      url: p.url,
      title: p.meta.title,
      description: p.meta.description,
    })),
  ];
  return NextResponse.json({ count: services.length, services });
}
