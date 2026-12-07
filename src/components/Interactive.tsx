'use client';
/**
 * Interactive helpers: FAQ accordion + animated counters + gallery lightbox.
 * Behaviours replicate the original site's elementskit accordion,
 * Elementor counter widget (data-to-value, duration 2000ms) and
 * Elementor lightbox slideshow on gallery clicks.
 */
import { useEffect, useRef, useState } from 'react';

/* ---------------- FAQ accordion ---------------- */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0); // first item active on original
  return (
    <div className="accordion">
      {items.map((it, i) => (
        <div className="accordion__item" key={it.q}>
          <button
            className="accordion__toggle"
            aria-expanded={openIdx === i}
            aria-controls={`faq-panel-${i}`}
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
          >
            <span>{it.q}</span>
            <span className="accordion__chevron" aria-hidden="true" />
          </button>
          <div id={`faq-panel-${i}`} className={`accordion__panel${openIdx === i ? ' open' : ''}`}>
            <p>{it.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Animated counter ---------------- */
export function Counter({ to, duration = 2000, delimiter = ',', prefix = '', suffix = '' }: {
  to: number; duration?: number; delimiter?: string; prefix?: string; suffix?: string;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started.current) {
        started.current = true;
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          setVal(Math.round(to * p));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  const fmt = delimiter === ','
    ? val.toLocaleString('en-US')
    : String(val);

  return (
    <span ref={ref}>
      {prefix}{fmt}{suffix}
    </span>
  );
}

/* ---------------- Gallery lightbox ---------------- */
export function GalleryLightbox({ images }: { images: { src: string; alt: string }[] }) {
  const [idx, setIdx] = useState<number | null>(null);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIdx(null);
      if (e.key === 'ArrowRight') setIdx((i) => (i === null ? null : (i + 1) % images.length));
      if (e.key === 'ArrowLeft') setIdx((i) => (i === null ? null : (i - 1 + images.length) % images.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [idx, images.length]);

  return (
    <>
      <div className="gallery-grid">
        {images.map((im, i) => (
          <a key={im.src + i} href={im.src} onClick={(e) => { e.preventDefault(); setIdx(i); }} aria-label={`Open image ${i + 1}`}>
            <img src={im.src} alt={im.alt || 'Cognident-Psychiatry and Dental Clinic'} loading="lazy" />
          </a>
        ))}
      </div>
      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setIdx(null)}>
          <button className="lightbox__nav lightbox__nav--prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setIdx((idx - 1 + images.length) % images.length); }}>‹</button>
          <img src={images[idx].src} alt={images[idx].alt} onClick={(e) => e.stopPropagation()} />
          <button className="lightbox__nav lightbox__nav--next" aria-label="Next" onClick={(e) => { e.stopPropagation(); setIdx((idx + 1) % images.length); }}>›</button>
          <button className="lightbox__close" aria-label="Close" onClick={() => setIdx(null)}>×</button>
        </div>
      )}
    </>
  );
}
