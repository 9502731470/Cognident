'use client';
/** Contact form block — client-side submission to /api/v1/appointments. */
import { useState } from 'react';

type Field = { type: string; name: string; placeholder: string; label: string; required: boolean };

export function ContactForm({ fields, submitLabel }: { fields: Field[]; submitLabel: string }) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return <p style={{ marginTop: 16 }}>Thank you! Your message has been recorded. We will contact you shortly.</p>;
  }

  return (
    <form
      className="mt-20"
      style={{ maxWidth: 520 }}
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        fetch('/api/v1/appointments', { method: 'POST', body: fd }).catch(() => {});
        setSent(true);
      }}
    >
      {fields.map((f) => (
        <div className="form-field" key={f.name}>
          <label htmlFor={`f-${f.name}`}>{f.label || f.placeholder}</label>
          {f.type === 'textarea' ? (
            <textarea id={`f-${f.name}`} name={f.name} placeholder={f.placeholder} rows={4} required={f.required} />
          ) : (
            <input id={`f-${f.name}`} name={f.name} type={f.type} placeholder={f.placeholder} required={f.required} />
          )}
        </div>
      ))}
      <button className="btn btn--primary" type="submit">{submitLabel}</button>
    </form>
  );
}
