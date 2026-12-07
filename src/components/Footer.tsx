/**
 * Site footer — replica of the original global footer template (Elementor
 * post 9): logo, Quick Links list, Contact Us block with the full address,
 * social icons, copyright line and "Powered By WhiteCoats" image.
 */
import { config } from '@/lib/site';

const QUICK_LINKS: { label: string; href: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Dental Services', href: '/dental-services' },
  { label: 'Psychiatry Services', href: '/psychiatry-services' },
  { label: 'Gallery', href: '/gallery' },
  { label: "Blogs-Let’s Talk Mental Health – Psychiatry", href: '/blogs/category/let-s-talk-mental-health' },
  { label: 'Blogs-Smile Secrets By Dr.Harshitha', href: '/blogs/category/smile-secrets-by-dr-harshitha' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={config.logo} alt="Cognident" style={{ width: 200 }} />
        </div>
        <div>
          <h5>Quick Links</h5>
          <ul className="footer-links">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h5>Contact Us</h5>
          <ul className="footer-contact">
            <li><a href={config.phoneHref}>+91-9000112181</a></li>
            <li><a href={config.emailHref}>info.cognident@gmail.com</a></li>
            <li>{config.address}</li>
          </ul>
          <div className="footer-social">
            <a href={config.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">FB</a>
            <a href={config.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
            <a href={config.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">YT</a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>{config.copyright}</p>
        <p className="powered-by">
          Powered By&nbsp;
          <img src={config.poweredByImg} alt="WhiteCoats" style={{ height: 22, display: 'inline-block', verticalAlign: 'middle' }} />
        </p>
      </div>
    </footer>
  );
}
