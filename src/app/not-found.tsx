import Link from 'next/link';

export const metadata = { title: 'Page not found - cognident' };

export default function NotFound() {
  return (
    <div className="container section text-center">
      <h1>Page not found</h1>
      <p style={{ margin: '16px auto', color: '#555' }}>
        The page you are looking for does not exist.
      </p>
      <Link className="btn btn--primary" href="/">Back to home</Link>
    </div>
  );
}
