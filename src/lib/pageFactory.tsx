/**
 * A small factory that generates page.tsx files for all "section-driven"
 * pages from the audited site.json — keeps every route thin & typed.
 */
import { notFound } from 'next/navigation';
import { getPage } from '@/lib/site';
import PageRenderer from '@/components/PageRenderer';

export function makeStaticPage(slug: string) {
  return function Page() {
    const page = getPage(slug);
    if (!page) notFound();
    return <PageRenderer page={page} />;
  };
}

export function pageMetadata(slug: string) {
  const page = getPage(slug);
  if (!page) return {};
  return {
    title: page.meta.title,
    description: page.meta.description,
    alternates: { canonical: page.meta.canonical },
    openGraph: {
      title: page.meta['og:title'],
      description: page.meta['og:description'],
      images: page.meta['og:image'] ? [page.meta['og:image']] : undefined,
      type: 'website',
    },
  };
}
