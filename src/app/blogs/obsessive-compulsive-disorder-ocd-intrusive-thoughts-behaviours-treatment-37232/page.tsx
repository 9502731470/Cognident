import { notFound } from 'next/navigation';
import { getPost } from '@/lib/site';
import { PostView } from '@/components/PostView';

const post = getPost('obsessive-compulsive-disorder-ocd-intrusive-thoughts-behaviours-treatment-37232');

export const metadata = post ? {
  title: post.meta.title,
  description: post.meta.description,
  alternates: { canonical: post.meta.canonical },
  openGraph: {
    title: post.meta['og:title'],
    description: post.meta['og:description'],
    images: post.meta['og:image'] ? [post.meta['og:image']] : undefined,
    type: 'article',
  },
} : {};

export default function BlogPostPage() {
  if (!post) notFound();
  return <PostView post={post} />;
}
