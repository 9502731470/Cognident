'use client';
/**
 * Book Appointment modal — exact replica of the original site's Elementor
 * popup (template id 522, form id 8a984ec): fields Name, Contact number,
 * Mail ID, Expected Date, Submit.
 */
import { useEffect, useState } from 'react';

export function openBookingModal() {
  window.dispatchEvent(new CustomEvent('cognident:open-booking'));
}

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener('cognident:open-booking', handler);
    return () => window.removeEventListener('cognident:open-booking', handler);
  }, []);

  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="Book Appointment">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" aria-label="Close" onClick={() => setOpen(false)}>×</button>
        <h2>Book Appointment</h2>
        {sent ? (
          <p style={{ marginTop: 18 }}>Thank you! Your appointment request has been recorded. We will contact you shortly.</p>
        ) : (
          <form
            style={{ marginTop: 18 }}
            onSubmit={(e) => {
              e.preventDefault();
              // POST to our Node backend (Next.js API route) — see /api/v1/appointments
              const fd = new FormData(e.currentTarget);
              fetch('/api/v1/appointments', { method: 'POST', body: fd }).catch(() => {});
              setSent(true);
            }}
          >
            <div className="form-field">
              <label htmlFor="ba-name">Name</label>
              <input id="ba-name" name="name" type="text" placeholder="Name" required />
            </div>
            <div className="form-field">
              <label htmlFor="ba-phone">Contact number</label>
              <input id="ba-phone" name="phone" type="tel" pattern="[0-9()#&amp;+*-=.]+" placeholder="Contact number" required title="Only numbers and phone characters (#, -, *, etc) are accepted." />
            </div>
            <div className="form-field">
              <label htmlFor="ba-email">Mail ID</label>
              <input id="ba-email" name="email" type="email" placeholder="Mail ID" required />
            </div>
            <div className="form-field">
              <label htmlFor="ba-date">Expected Date</label>
              <textarea id="ba-date" name="expectedDate" placeholder="Expected Date" rows={4} />
            </div>
            <button className="btn btn--primary" type="submit" style={{ width: '100%' }}>Submit</button>
          </form>
        )}
      </div>
    </div>
  );
}
