/**
 * Book Appointment button — on the original site the service cards open the
 * Elementor popup (id 522) and the hero/header buttons call tel:+919000112181.
 * Both behaviours are supported via props.
 */
'use client';
import { openBookingModal } from './BookingModal';

type Props = { variant?: 'popup' | 'tel'; className?: string; children: React.ReactNode };

export default function BookButton({ variant = 'popup', className = 'btn', children }: Props) {
  if (variant === 'tel') {
    return (
      <a href="tel:+919000112181" className={className}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={openBookingModal}>
      {children}
    </button>
  );
}
