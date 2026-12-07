'use client';
/**
 * Site header — replica of the original global header template (Elementor
 * post 14): dark teal top contact bar (phone / email / maps link + socials),
 * white main bar with logo and nav menu, "Book An Appointment" tel button.
 * Mobile hamburger appears below 1024px (original Elementor breakpoint).
 */
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { nav, config } from '@/lib/site';

const NAV: { label: string; href: string; children?: { label: string; href: string }[] }[] = (() => {
  const items: { label: string; href: string; children?: { label: string; href: string }[] }[] = [];
  for (const item of nav) {
    const href = item.href.startsWith('/') ? item.href : item.href.replace('https://cognident.in', '') || '/';
    if (item.depth === 0) {
      items.push({ label: item.label, href: item.href === '#' ? '#' : href });
    } else if (items.length) {
      const parent = items[items.length - 1];
      parent.children = parent.children || [];
      parent.children.push({ label: item.label, href: href });
    }
  }
  return items;
})();

function HeaderBar() {
  return (
    <div className="topbar" style={{ background: 'var(--e-global-color-primary)', color: '#fff', fontSize: 13.5 }}>
      <div className="container topbar__inner">
        <div className="topbar__contacts">
          <a href={config.phoneHref} className="topbar__item">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 2a15 15 0 0 0 5.5 5.5l2-2.5 5 2v4c0 1.1-.9 2-2 2C10 21 3 14 3 5c0-1.1.9-2 2-2Z" /></svg>
            +91-9000112181
          </a>
          <a href={config.emailHref} className="topbar__item">
            <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m4 7 8 6 8-6" /></svg>
            info.cognident@gmail.com
          </a>
          <a href={config.mapsUrl} target="_blank" rel="noopener noreferrer" className="topbar__item topbar__sep">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
            Madhapur, Hyderabad
          </a>
        </div>
        <div className="topbar__social">
          <a href={config.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Find us on the map">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
          </a>
          <a href={config.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14 21v-8h3l.5-3H14V8c0-.9.3-1.5 1.7-1.5H18V3.8c-.4-.1-1.5-.2-2.8-.2-2.8 0-4.7 1.7-4.7 4.8V10H8v3h2.5v8Z" /></svg>
          </a>
          <a href={config.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.8" r="1" /></svg>
          </a>
          <a href={config.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M22 8a3 3 0 0 0-2-2.2C18.2 5.3 12 5.3 12 5.3s-6.2 0-8 .5A3 3 0 0 0 2 8a31 31 0 0 0-.5 4 31 31 0 0 0 .5 4 3 3 0 0 0 2 2.2c1.8.5 8 .5 8 .5s6.2 0 8-.5a3 3 0 0 0 2-2.2 31 31 0 0 0 .5-4 31 31 0 0 0-.5-4Z" /><path d="m10 15 5-3-5-3Z" /></svg>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="site-header">
      <HeaderBar />
      <div className={`mainbar${stuck ? ' mainbar--stuck' : ''}`}>
        <div className="container mainbar__inner">
          <a href="/" className="logo" aria-label="Cognident home">
            {/* logo path mirrors original wp-content path */}
            <img src={config.logo} alt="Cognident" />
          </a>
          <nav className="nav" aria-label="Main navigation">
            <ul className="nav__list">
              {NAV.map((item) => {
                const active = pathname.replace(/\/$/, '') === item.href.replace(/\/$/, '');
                const linkClass = `nav__link${active ? ' nav__link--active' : ''}`;
                return (
                  <li key={item.label} className={item.children ? 'nav__item nav__item--has-children' : 'nav__item'}>
                    {item.href === '#' ? (
                      <span className={linkClass}>{item.label}</span>
                    ) : (
                      <a href={item.href} className={linkClass}>{item.label}</a>
                    )}
                    {item.children && (
                      <ul className="nav__dropdown">
                        {item.children.map((c) => (
                          <li key={c.label}><a href={c.href} className="nav__dropdown-link">{c.label}</a></li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          <a href={config.phoneHref} className="btn mainbar__cta">Book An Appointment</a>
          <button
            className="burger" aria-label="Toggle menu" aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu">
          <ul>
            {NAV.map((item) => (
              <li key={item.label}>
                {item.href === '#' ? (
                  <span className="mobile-menu__parent">{item.label}</span>
                ) : (
                  <a href={item.href}>{item.label}</a>
                )}
                {item.children && (
                  <ul className="mobile-menu__sub">
                    {item.children.map((c) => (
                      <li key={c.label}><a href={c.href}>{c.label}</a></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <a href={config.phoneHref} className="btn mobile-menu__cta">Book An Appointment</a>
        </div>
      )}
    </header>
  );
}
