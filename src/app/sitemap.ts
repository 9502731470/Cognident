import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

/** sitemap.xml — mirrors the original site's Yoast sitemap URL set. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.config.domain;
  const urls: MetadataRoute.Sitemap = [];

  const add = (u: string) => urls.push({ url: u, changeFrequency: 'weekly', priority: 0.7 });

  add(`${base}/`);
  for (const p of Object.values(site.pages)) if (p.url) add(p.url);
  for (const p of Object.values(site.servicePages)) add(p.url);
  for (const p of Object.values(site.treatmentPages)) add(p.url);
  for (const p of Object.values(site.categoryPages)) add(p.url);
  for (const [, p] of Object.entries(site.posts)) add(p.url);

  return urls;
}
