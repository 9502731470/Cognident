/**
 * PostView — renders a single blog post exactly like the original single-post
 * template (Elementor id 17): H1 title, featured image, reviewer chip
 * ("Medically reviewed by ..."), date, article body (h2/h3/p/ul/img),
 * share buttons row.
 */
import { PostEntry, PostBlock } from '@/lib/site';

export function PostView({ post }: { post: PostEntry }) {
  const pm = post.postMeta;
  const body = post.post;

  // reviewer chip paragraphs come at the start of the body when the post
  // uses the Elementor wp-post template
  const chipParas = body.slice(0, 3).filter((b): b is Extract<PostBlock, { type: 'p' }> => b.type === 'p');
  const rest = body.filter((b) => !chipParas.includes(b as Extract<PostBlock, { type: 'p' }>));

  return (
    <article className="container section">
      <h1 style={{ fontSize: 34, lineHeight: 1.25 }}>{post.meta.title.split(' | ')[0]}</h1>

      {pm.featuredImage && (
        <img className="article__featured" src={pm.featuredImage} alt={post.meta.title.split(' | ')[0]} />
      )}

      {pm.reviewer && (
        <div className="review-chip" style={{ maxWidth: 560, margin: '18px 0' }}>
          {pm.reviewerImage && <img src={pm.reviewerImage} alt={pm.reviewer} />}
          <div>
            <div className="review-chip__name">
              Medically reviewed by {pm.reviewer}
            </div>
            {chipParas[1] && <div className="review-chip__role">{(chipParas[1] as { text: string }).text}</div>}
            {chipParas[2] && <div className="review-chip__role">{(chipParas[2] as { text: string }).text}</div>}
          </div>
        </div>
      )}

      {pm.date && (
        <p style={{ color: '#777', fontSize: 14, marginBottom: 20 }}>
          <time>{pm.date}</time>
        </p>
      )}

      <div className="article">
        <div className="article__body">
          {rest.map((b, i) => {
            if (b.type === 'h' && b.level === 2) {
              return <h2 key={i}>{b.text}</h2>;
            }
            if (b.type === 'h' && b.level === 3) {
              return <h3 key={i}>{b.text}</h3>;
            }
            if (b.type === 'h' && b.level >= 4) {
              return <h4 key={i}>{b.text}</h4>;
            }
            if (b.type === 'p') return <p key={i}>{b.text}</p>;
            if (b.type === 'list') {
              return (
                <ul key={i}>
                  {b.items.map((li, j) => <li key={j}>{li}</li>)}
                </ul>
              );
            }
            if (b.type === 'img') {
              return <img key={i} src={b.src} alt={b.alt ?? ''} loading="lazy" />;
            }
            return null;
          })}
        </div>
      </div>
    </article>
  );
}
