import type { ReactNode } from 'react';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BookingModal from '@/components/BookingModal';

export const metadata = {
  title: 'Cognident Clinic | Psychiatry & Dental Care Services',
  description:
    'Cognident Clinic offers psychiatry and dental care including anxiety, ADHD, implants, RCT, braces, Invisalign, smile design, and cosmetic dentistry.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US">
      <head>
        <link rel="icon" href="/wp-content/uploads/2026/05/cropped-COGNIDENT_LOGO_RGB_TR2-32x32.png" sizes="32x32" type="image/png" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <div className="page">
          <Header />
          <main className="page__main">{children}</main>
          <Footer />
          <WhatsAppButton />
          <BookingModal />
        </div>
      </body>
    </html>
  );
}
