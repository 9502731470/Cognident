/**
 * Generic page renderer: renders a page's audited sections in the exact
 * order captured from the original site. Used by about, services hubs,
 * sub-service pages, treatment pages, awards, contact, doctors, etc.
 */
import { allPosts, config, PageEntry, Section } from '@/lib/site';
import { Accordion, Counter, GalleryLightbox } from '@/components/Interactive';
import BookButton from '@/components/BookButton';
import { ContactForm } from '@/components/ContactForm';

/** The contact / appointment form block (client-side submission). */
export function FormBlock({ fields, submitLabel }: { fields: { type: string; name: string; placeholder: string; label: string; required: boolean }[]; submitLabel: string }) {
  return <ContactForm fields={fields} submitLabel={submitLabel} />;
}

function renderSection(s: Section, i: number) {
  switch (s.type) {
    case 'heading': {
      const tags = ['h1', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;
      const H = tags[Math.min(Math.max(s.level, 1), 6)];
      return <H key={i}>{s.text}</H>;
    }
    case 'text':
      return <p key={i} style={{ color: '#555' }}>{s.text}</p>;
    case 'image':
      return <img key={i} src={s.src} alt={s.alt} style={{ maxWidth: '100%', borderRadius: 6 }} loading="lazy" />;
    case 'list':
      return (
        <ul key={i} style={{ paddingLeft: 20, listStyle: 'disc', color: '#555', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {s.items.map((it, j) => <li key={j}>{it}</li>)}
        </ul>
      );
    case 'button':
      return (
        <div key={i} style={{ marginTop: 12 }}>
          {s.href?.startsWith('tel:') ? (
            <a className="btn" href={s.href}>{s.label}</a>
          ) : s.href?.startsWith('#elementor-action') ? (
            <BookButton className="btn">{s.label}</BookButton>
          ) : (
            <a className="btn" href={localizeHref(s.href || '#')}>{s.label}</a>
          )}
        </div>
      );
    case 'counter':
      return (
        <div key={i} className="stat__value">
          <Counter
            to={Number(s.to ?? 0)}
            duration={Number(s.duration ?? 2000)}
            delimiter={s.delimiter ?? ''}
            prefix={s.prefix}
            suffix={s.suffix}
          />
          {s.title && <div className="stat__title">{s.title}</div>}
        </div>
      );
    case 'gallery':
      return <GalleryLightbox key={i} images={s.items} />;
    case 'video':
      return (
        <video key={i} controls controlsList="nodownload" preload="metadata" src="/media/Cognident-clinic-tour.mp4" style={{ width: '100%', borderRadius: 8 }} />
      );
    case 'form':
      return <FormBlock key={i} fields={s.fields} submitLabel={s.submitLabel} />;
    case 'accordion':
      return <Accordion key={i} items={s.items} />;
    case 'social':
      return null; // social icon rows are rendered by header/footer
    case 'htmlblocks': {
      return renderHtmlBlocks(s.blocks, i);
    }
    case 'carousel':
      return (
        <div key={i} className="cards-grid">
          {s.slides.map((sl, j) => (
            <figure key={j} className="card">
              {sl.img && <img className="card__img" src={sl.img} alt={sl.text.slice(0, 60)} loading="lazy" />}
              <figcaption className="card__body">
                <p className="card__text">{sl.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      );
    default:
      return null;
  }
}

function getSlug(page: PageEntry) {
  return page.url.replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop() ?? '';
}

function localizeHref(href: string) {
  if (href.startsWith(config.domain)) {
    return href.slice(config.domain.length) || '/';
  }
  return href;
}

function renderServiceCards(sections: Section[]) {
  const cards: React.ReactNode[] = [];

  for (let i = 0; i < sections.length; i += 1) {
    const image = sections[i];
    if (image.type !== 'image' || !image.src || !image.alt) continue;

    const titleIndex = sections.findIndex(
      (section, index) => index > i && section.type === 'heading' && section.level === 2,
    );
    if (titleIndex === -1) continue;

    const nextImageIndex = sections.findIndex(
      (section, index) => index > i && section.type === 'image',
    );
    if (nextImageIndex !== -1 && titleIndex > nextImageIndex) continue;

    const endIndex = nextImageIndex === -1 ? sections.length : nextImageIndex;
    const title = sections[titleIndex];
    if (title.type !== 'heading') continue;

    const description = sections
      .slice(titleIndex + 1, endIndex)
      .find((section) => section.type === 'text');
    const buttons = sections
      .slice(titleIndex + 1, endIndex)
      .filter((section) => section.type === 'button');

    cards.push(
      <article className="card service-card" key={`${image.src}-${i}`}>
        <img className="card__img" src={image.src} alt={image.alt} loading="lazy" />
        <div className="card__body">
          <h2 className="card__title">{title.text}</h2>
          {description?.type === 'text' && <p className="card__text">{description.text}</p>}
          {buttons.length > 0 && (
            <div className="card__actions">
              {buttons.map((button, index) => renderSection(button, index))}
            </div>
          )}
        </div>
      </article>,
    );
    i = endIndex - 1;
  }

  return cards.length > 0 ? <div className="cards-grid service-cards">{cards}</div> : null;
}

function renderAboutPage(sections: Section[]) {
  const doctorsHeadingIndex = sections.findIndex(
    (section) => section.type === 'heading' && section.text === 'Our Doctors',
  );
  const doctors = sections
    .map((section, index) => ({ section, index }))
    .filter(
      ({ section }) =>
        section.type === 'heading' &&
        section.level === 2 &&
        section.text.startsWith('Dr.'),
    );

  if (doctorsHeadingIndex === -1 || doctors.length === 0) return null;

  const stats = sections.flatMap((section, index) => {
    if (section.type !== 'counter') return [];
    const label = sections[index + 1];
    return [{
      ...section,
      title: label?.type === 'text' ? label.text : section.title,
    }];
  });

  return (
    <>
      <section className="about-doctors">
        <div className="container about-doctors__inner">
          <h2 className="about-doctors__title">Our Doctors</h2>
          <div className="about-doctors__rows">
            {doctors.map(({ section, index }, doctorIndex) => {
              if (section.type !== 'heading') return null;
              const nextDoctor = doctors[doctorIndex + 1]?.index
                ?? sections.findIndex((candidate, candidateIndex) =>
                  candidateIndex > index &&
                  ((candidate.type === 'heading' && candidate.level <= 2) ||
                    (candidate.type === 'image' && candidate.alt !== section.text)),
                );
              const detailsEnd = nextDoctor === -1 ? sections.length : nextDoctor;
              const image = sections.find(
                (candidate) => candidate.type === 'image' && candidate.alt === section.text,
              );
              const details = sections
                .slice(index, detailsEnd)
                .filter((candidate) => candidate !== image);

              return (
                <article
                  className={`about-doctor${doctorIndex % 2 === 1 ? ' about-doctor--alternate' : ''}`}
                  key={section.text}
                >
                  {image?.type === 'image' && (
                    <img
                      className="about-doctor__image"
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                    />
                  )}
                  <div className="about-doctor__content">
                    {details.map((detail, detailIndex) => renderSection(detail, detailIndex))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      {stats.length > 0 && (
        <section className="about-stats">
          <div className="container stats">
            {stats.map((stat, index) => (
              <div className="about-stat" key={`${stat.title}-${index}`}>
                <div className="stat__value">
                  <Counter
                    to={Number(stat.to ?? 0)}
                    duration={Number(stat.duration ?? 2000)}
                    delimiter={stat.delimiter ?? ''}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="stat__title">{stat.title}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

const blogCategoryPostSlugs: Record<string, string[]> = {
  health: [
    'obsessive-compulsive-disorder-ocd-intrusive-thoughts-behaviours-treatment-37232',
    'social-anxiety-disorder-more-than-just-being-shy-35669',
    'tmj-disorder-causes-symptoms-treatment-options-34781',
  ],
  'let-s-talk-mental-health': [
    'social-anxiety-disorder-more-than-just-being-shy-35669',
    'panic-disorder-when-anxiety-becomes-a-physical-emergency-34031',
    'understanding-dementia-symptoms-causes-diagnosis-and-treatment',
    'understanding-sexual-identity-crisis-symptoms-causes-diagnosis-and-support',
    'anxiety-disorders-what-to-know-about-symptoms-and-treatment-30494',
    'panic-attacks-a-survivors-story-how-a-psychiatrist-can-help',
    'racing-thoughts-is-there-an-end-to-overthinking',
    'mental-health-matters-signs-you-need-support',
    'why-mental-health-matters-a-complete-guide',
  ],
  'smile-secrets-by-dr-harshitha': [
    'will-root-canal-treated-tooth-last-lifetime',
    'porcelain-vs-composite-veneers',
    'wisdom-tooth-removal-aftercare',
    'do-all-wisdom-teeth-need-to-be-removed',
    'when-does-a-tooth-need-a-dental-crown',
    'when-should-you-choose-dental-veneers',
    'when-is-dental-bridge-better-than-dental-implant',
    'dark-gums-gingival-depigmentation-laser-vs-surgical',
    'what-to-eat-with-braces-food-guide',
    'is-fluoride-bad-for-kids-teeth-what-parents-need-to-know',
  ],
  uncategorized: ['cognident-hyderabad-services-booking-contact'],
};

const blogArchiveTitles: Record<string, string> = {
  'obsessive-compulsive-disorder-ocd-intrusive-thoughts-behaviours-treatment-37232':
    'Obsessive Compulsive Disorder (OCD): Intrusive Thoughts, Behaviours & Treatment',
  'understanding-dementia-symptoms-causes-diagnosis-and-treatment':
    'Understanding Dementia: Symptoms, Causes, Diagnosis, and Treatment',
  'understanding-sexual-identity-crisis-symptoms-causes-diagnosis-and-support':
    'Understanding Sexual Identity Crisis: Symptoms, Causes, Diagnosis, and Support',
  'panic-attacks-a-survivors-story-how-a-psychiatrist-can-help':
    'Panic Attacks: A Survivor’s Story & How a Psychiatrist Can Help',
};

function renderBlogCategory(page: PageEntry, slug: string) {
  const categorySlug = slug.split('/').pop() ?? '';
  const postSlugs = blogCategoryPostSlugs[categorySlug];
  if (!postSlugs) return null;

  const cards = renderBlogPostCards(postSlugs);
  const title = page.meta.title.replace(/ Archives - cognident$/i, '');

  return (
    <main className="container section blog-archive">
      <h1 className="blog-archive__title">Category: {title}</h1>
      <div className="blog-archive__grid">{cards}</div>
    </main>
  );
}

const blogLandingCategories: Record<string, string> = {
  'lets-talk-mental-health-psychiatry': 'let-s-talk-mental-health',
  'smile-secrets-by-dr-harshitha': 'smile-secrets-by-dr-harshitha',
};

function renderBlogLanding(page: PageEntry, slug: string) {
  const categorySlug = blogLandingCategories[slug];
  const postSlugs = blogCategoryPostSlugs[categorySlug];
  if (!postSlugs) return null;

  const title = page.sections.find(
    (section) => section.type === 'heading' && section.level === 1,
  );
  if (!title || title.type !== 'heading') return null;

  return (
    <>
      <PageHero title={title.text} />
      <main className="container section blog-archive">
        <div className="blog-archive__grid">{renderBlogPostCards(postSlugs)}</div>
      </main>
    </>
  );
}

function renderBlogPostCards(postSlugs: string[]) {
  const postsBySlug = new Map(
    allPosts.map(([postPath, post]) => [postPath.replace(/^blogs\//, ''), post]),
  );
  const posts = postSlugs.flatMap((postSlug) => {
    const post = postsBySlug.get(postSlug);
    return post ? [{ postSlug, post }] : [];
  });

  return (
    posts.map(({ postSlug, post }) => {
      const title = blogArchiveTitles[postSlug]
        ?? post.meta.title.replace(/\s+-\s+cognident$/i, '');
      const excerpt = post.meta.description
        || post.post.find((block) => block.type === 'p')?.text
        || '';
      const href = `/blogs/${postSlug}/`;
      return (
        <article className="card blog-archive__card" key={postSlug}>
          {post.postMeta.featuredImage && (
            <a href={href}>
              <img
                className="card__img"
                src={post.postMeta.featuredImage}
                alt={title}
                loading="lazy"
              />
            </a>
          )}
          <div className="card__body">
            <h2 className="card__title">
              <a href={href}>{title}</a>
            </h2>
            {excerpt && <p className="card__text">{excerpt}</p>}
            <a className="link-more" href={href} aria-label={`Read more about ${title}`}>
              Read More »
            </a>
          </div>
        </article>
      );
    })
  );
}

function renderHtmlBlocks(
  blocks: Extract<Section, { type: 'htmlblocks' }>['blocks'],
  key: string | number,
  className = 'rich-content',
) {
  const out: React.ReactNode[] = [];
  let list: React.ReactNode[] = [];
  const flush = () => {
    if (list.length) {
      out.push(
        <ul key={`ul-${out.length}`} style={{ paddingLeft: 20, listStyle: 'disc', color: '#555', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {list}
        </ul>
      );
      list = [];
    }
  };

  let index = 0;
  while (index < blocks.length) {
    const block = blocks[index];
    if (block.type === 'h3') {
      const cards: { heading: string; text?: string }[] = [];
      let cursor = index;
      while (blocks[cursor]?.type === 'h3') {
        const heading = blocks[cursor];
        if (heading.type !== 'h3') break;
        cursor += 1;
        const paragraph = blocks[cursor];
        cards.push({
          heading: heading.text ?? '',
          text: paragraph?.type === 'p' ? paragraph.text : undefined,
        });
        if (paragraph?.type === 'p') cursor += 1;
      }

      if (cards.length > 1) {
        flush();
        out.push(
          <div className="detail-cards" key={`cards-${index}`}>
            {cards.map((card, cardIndex) => (
              <article className="detail-card" key={`${card.heading}-${cardIndex}`}>
                <h3>{card.heading}</h3>
                {card.text && <p style={{ color: '#555' }}>{card.text}</p>}
              </article>
            ))}
          </div>,
        );
        index = cursor;
        continue;
      }
    }

    if (block.type === 'li') {
      list.push(<li key={index}>{block.text}</li>);
      index += 1;
      continue;
    }
    flush();
    if (block.type === 'img') {
      out.push(<img key={index} src={block.src} alt={block.alt ?? ''} loading="lazy" />);
    } else if (block.type.startsWith('h')) {
      const level = Math.min(Math.max(Number(block.type[1]) || 2, 1), 6);
      const tags = ['h1', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;
      const Heading = tags[level];
      out.push(<Heading key={index}>{block.text}</Heading>);
    } else {
      out.push(<p key={index} style={{ color: '#555' }}>{block.text}</p>);
    }
    index += 1;
  }
  flush();

  return <div key={key} className={`rich-content ${className}`}>{out}</div>;
}

function renderServiceDetails(blocks: Extract<Section, { type: 'htmlblocks' }>['blocks']) {
  const imageIndex = blocks.findIndex((block) => block.type === 'img');
  if (imageIndex === -1) return renderHtmlBlocks(blocks, 'service-content');
  const image = blocks[imageIndex];
  if (image.type !== 'img') return renderHtmlBlocks(blocks, 'service-content');

  return (
    <>
      <div className="service-intro">
        <div className="service-intro__copy">
          {renderHtmlBlocks(blocks.slice(0, imageIndex), 'service-intro-copy')}
        </div>
        <img className="service-intro__image" src={image.src} alt={image.alt ?? ''} />
      </div>
      {renderHtmlBlocks(blocks.slice(imageIndex + 1), 'service-detail-content', 'service-detail-content')}
    </>
  );
}

export default function PageRenderer({ page, children }: { page: PageEntry; children?: React.ReactNode }) {
  const firstContentHeading = page.sections.findIndex(
    (section) => section.type === 'heading' && section.level === 1,
  );
  const headerAppointment = page.sections.findIndex(
    (section) => section.type === 'button' && section.label === 'Book An Appointment',
  );
  const contentStart = firstContentHeading === -1
    ? Math.max(headerAppointment + 1, 0)
    : firstContentHeading;
  const footerBrand = page.sections.findIndex(
    (section, index) =>
      index >= contentStart && section.type === 'image' && section.src === config.logo,
  );
  const footerLinks = page.sections.findIndex(
    (section, index) =>
      index >= contentStart && section.type === 'heading' && section.text === 'Quick Links',
  );
  const contentSections = page.sections.slice(
    contentStart,
    footerBrand !== -1 ? footerBrand : footerLinks === -1 ? undefined : footerLinks,
  );
  const pageTitle = contentSections[0]?.type === 'heading' && contentSections[0].level === 1
    ? contentSections[0]
    : undefined;
  const bodySections = pageTitle ? contentSections.slice(1) : contentSections;
  const slug = getSlug(page);
  const isDetailPage = slug.startsWith('dental-services-')
    || slug.startsWith('psychiatry-services-')
    || bodySections[0]?.type === 'htmlblocks';

  if (page.url.includes('/blogs/category/')) {
    const archive = renderBlogCategory(page, page.url.replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').slice(-2).join('/'));
    if (archive) return <>{archive}{children}</>;
  }

  const blogLanding = renderBlogLanding(page, slug);
  if (blogLanding) return <>{blogLanding}{children}</>;

  if (slug === 'about-us') {
    const aboutPage = renderAboutPage(bodySections);
    if (aboutPage) {
      return (
        <>
          {pageTitle && <PageHero title={pageTitle.text} />}
          {aboutPage}
          {children}
        </>
      );
    }
  }

  if (slug === 'dental-services' || slug === 'psychiatry-services') {
    const cards = renderServiceCards(bodySections);
    if (cards) {
      return (
        <>
          {pageTitle && <PageHero title={pageTitle.text} />}
          <div className="container section">{cards}</div>
          {children}
        </>
      );
    }
  }

  const serviceDetails = bodySections[0]?.type === 'htmlblocks'
    && (slug.startsWith('dental-services-') || slug.startsWith('psychiatry-services-'))
    ? bodySections[0]
    : undefined;
  if (serviceDetails?.type === 'htmlblocks') {
    return (
      <>
        {pageTitle && <PageHero title={pageTitle.text} />}
        <div className="container section page-renderer page-renderer--detail">
          {renderServiceDetails(serviceDetails.blocks)}
        </div>
        {children}
      </>
    );
  }

  return (
    <>
      {pageTitle && <PageHero title={pageTitle.text} />}
      <div className={`container section page-renderer${isDetailPage ? ' page-renderer--detail' : ''}`}>
        {bodySections.map((s, i) => renderSection(s, i))}
        {children}
      </div>
    </>
  );
}

function PageHero({ title }: { title: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <h1>{title}</h1>
      </div>
    </section>
  );
}
