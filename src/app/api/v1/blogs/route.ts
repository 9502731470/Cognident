import { NextResponse } from 'next/server';
import { allPosts } from '@/lib/site';

/** GET /api/v1/blogs — all 38 audited posts (slug, title, excerpt, category). */
export async function GET() {
  const posts = allPosts.map(([slug, p]) => ({
    slug: slug.replace('blogs/', ''),
    url: p.url,
    title: p.meta.title,
    description: p.meta.description,
    date: p.postMeta.date ?? null,
    reviewer: p.postMeta.reviewer ?? null,
    category: slug.endsWith('—') ? null : undefined,
  }));
  return NextResponse.json({ count: posts.length, posts });
}
