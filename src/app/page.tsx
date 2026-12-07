/**
 * Homepage — exact section order replicated from the original site (Elementor
 * post 58): hero banner with overlay image, About intro with "View More",
 * four animated counters, 3 dental service cards + "View All Dental
 * Services", 3 psychiatry service cards + "View All Psychiatry Services",
 * FAQs accordion, "Need More Help or Information?" CTA, "Words from Our
 * Patients" closing text, then the global footer.
 */
import { home } from '@/lib/site';
import BookButton from '@/components/BookButton';
import { Accordion, Counter } from '@/components/Interactive';

const heroImg = '/wp-content/uploads/2026/06/download-18.jpg';
const mobileHeroImg = '/wp-content/uploads/2026/05/value-2026-05-25T161321.817.jpg';
const aboutImg = '/wp-content/uploads/2026/06/download-18.jpg';

export const metadata = {
  title: home.meta.title,
  description: home.meta.description,
  openGraph: {
    title: home.meta['og:title'],
    description: home.meta['og:description'],
    images: [home.meta['og:image']],
    type: 'website',
  },
  alternates: { canonical: home.meta.canonical },
};

type ServiceCard = { img: string; title: string; text: string };

const dental: ServiceCard[] = [
  { img: '/wp-content/uploads/2026/07/Dental-implant-2.png', title: 'Dental Implants', text: 'Permanent dental implants restore missing teeth, improve chewing, and give a natural-looking confident smile.' },
  { img: '/wp-content/uploads/2026/07/Root-canal-treatment-4.png', title: 'Root Canal Treatment', text: 'Painless root canal treatment removes tooth infection, relieves pain, and saves damaged natural teeth.' },
  { img: '/wp-content/uploads/2026/05/services-2026-05-25T143700.558.png', title: 'Teeth Whitening', text: 'Professional teeth whitening removes stains and gives a brighter, whiter, and attractive smile safely.' },
];

const psychiatry: ServiceCard[] = [
  { img: '/wp-content/uploads/2026/05/services-2026-05-25T145524.047.png', title: 'Depression Treatment', text: 'Expert depression treatment and counselling help improve emotional wellbeing and mental health recovery.' },
  { img: '/wp-content/uploads/2026/05/services-2026-05-25T145639.154.png', title: 'Anxiety Disorder Treatment', text: 'Advanced anxiety treatment helps manage panic attacks, stress, fear, and emotional health effectively.' },
  { img: '/wp-content/uploads/2026/06/services-2026-06-04T141141.364.png', title: 'OCD & Phobia Treatment', text: 'Specialized OCD and phobia therapy helps control obsessive thoughts, compulsions, and irrational fears.' },
];

const faqItems: { q: string; a: string }[] =
  (home.sections.find((s): s is Extract<typeof s, { type: 'accordion' }> => s.type === 'accordion') as { items: { q: string; a: string }[] } | undefined)?.items ?? [];

const stats: { to: number; suffix: string; delimiter: string; title: string }[] = [
  { to: 15, suffix: '+', delimiter: '', title: 'Years of Experience' },
  { to: 10000, suffix: '+', delimiter: ',', title: 'Happy Smiles' },
  { to: 5000, suffix: '+', delimiter: ',', title: 'Dental Procedures' },
  { to: 99, suffix: '%', delimiter: '', title: 'Patient Satisfaction' },
];

function ServiceCards({ items }: { items: ServiceCard[] }) {
  return (
    <div className="cards-grid">
      {items.map((c) => (
        <article className="card" key={c.title}>
          <img className="card__img" src={c.img} alt={c.title} />
          <div className="card__body">
            <h3 className="card__title">{c.title}</h3>
            <p className="card__text">{c.text}</p>
            <div className="card__actions">
              <BookButton className="btn">Book Appointment</BookButton>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section
        className="hero"
        style={{
          '--hero-image': `url("${heroImg}")`,
          '--hero-image-mobile': `url("${mobileHeroImg}")`,
        } as React.CSSProperties}
      >
        <div className="container">
          <div className="hero__inner">
            <h1>Advanced Psychiatry &amp; Dental Care</h1>
            <p className="hero__subtitle">Expert mental health and dental treatments for healthy, confident living.</p>
            <BookButton variant="tel" className="btn">Book An Appointment</BookButton>
          </div>
        </div>
      </section>

      {/* ---------- About intro + counters ---------- */}
      <section className="section home-about">
        <div className="container">
          <div className="home-about__grid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="home-about__image" src={aboutImg} alt="Cognident Clinic" />
            <div className="home-about__content">
              <h2>About Cognident-Psychiatry and Dental Clinic in Madhapur</h2>
              <p>
                Cognident Psychiatry and Dental Clinic offers advanced mental health and dental care services in a safe,
                compassionate, and patient-friendly environment. Our experienced specialists provide expert treatment for
                depression, anxiety, ADHD, stress disorders, addiction care, and behavioral therapy along with comprehensive
                dental treatments including dental implants, painless &amp; microscopic root canal treatment, Invisalign,
                braces, smile designing, cosmetic dentistry, and laser dentistry. Using modern technology and personalized
                treatment plans, we focus on improving both emotional wellbeing and oral health. We are committed to
                providing affordable, ethical, and high-quality healthcare solutions with patient comfort, confidentiality,
                and long-term wellness as our top priorities.
              </p>
              <a className="link-more" href="/about-us">View More</a>
            </div>
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.title}>
                <div className="stat__value">
                  <Counter to={s.to} suffix={s.suffix} delimiter={s.delimiter} duration={2000} />
                </div>
                <div className="stat__title">{s.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Dental services ---------- */}
      <section className="section section--tint">
        <div className="container">
          <h2 className="section-title">Our Dental Services</h2>
          <ServiceCards items={dental} />
          <div className="text-center mt-20">
            <a className="btn btn--primary" href="/dental-services">View All Dental Services</a>
          </div>
        </div>
      </section>

      {/* ---------- Psychiatry services ---------- */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Psychiatry Services</h2>
          <ServiceCards items={psychiatry} />
          <div className="text-center mt-20">
            <a className="btn btn--primary" href="/psychiatry-services">View All Psychiatry Services</a>
          </div>
        </div>
      </section>

      {/* ---------- FAQs ---------- */}
      <section className="section section--tint">
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 className="section-title">FAQs</h2>
          <Accordion items={faqItems} />
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section">
        <div className="container text-center">
          <h2>Need More Help or Information?</h2>
          <p style={{ margin: '12px auto 22px', color: '#555', maxWidth: 560 }}>
            Book Appointment — call us at +91-9000112181.
          </p>
          <BookButton variant="tel" className="btn">Book Appointment</BookButton>
        </div>
      </section>

      {/* ---------- Words from our patients ---------- */}
      <section className="section section--tint">
        <div className="container">
          <h2 className="section-title">Words from Our Patients</h2>
          <p style={{ textAlign: 'center', color: '#555', maxWidth: 720, margin: '0 auto' }}>
            CogniDent Psychiatry &amp; Dental Clinic offers expert mental health care, depression and anxiety treatment,
            dental implants, root canal treatment, Invisalign, and smile makeover services.
          </p>
        </div>
      </section>
    </>
  );
}
