'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { isValidEmail, isValidPhone } from '@/lib/utils';

export function EnquiryForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', program: 'B.Tech', message: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.name.trim().length < 2) return setError('Please enter your name.');
    if (!isValidEmail(form.email)) return setError('Please enter a valid email.');
    if (!isValidPhone(form.phone)) return setError('Please enter a valid phone number.');
    if (form.message.trim().length < 10) return setError('Please enter at least 10 characters.');

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      if (!res.ok || !data.ok) setError(data.message || 'Could not submit.');
      else {
        setDone(data.message);
        setForm({ name: '', email: '', phone: '', program: 'B.Tech', message: '' });
      }
    } catch {
      setError('Network error. Please email info@gpcet.ac.in directly.');
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="border border-emerald-300 bg-emerald-50 p-6 text-sm text-emerald-950">
        <p className="flex items-center gap-2 font-semibold">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          Enquiry Received
        </p>
        <p className="mt-2">{done}</p>
        <button
          type="button"
          onClick={() => setDone('')}
          className="mt-4 bg-brand-blue px-4 py-2 text-xs font-medium text-white hover:bg-brand-blue-dark"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  const inputCls =
    'w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-blue focus:outline-none';

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          id="enq-name"
          name="name"
          type="text"
          aria-label="Full Name"
          placeholder="Full Name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={inputCls}
        />
        <input
          id="enq-email"
          name="email"
          type="email"
          aria-label="Email Address"
          placeholder="Email Address *"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={inputCls}
        />
        <input
          id="enq-phone"
          name="phone"
          type="tel"
          aria-label="Phone Number"
          placeholder="Phone Number *"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className={inputCls}
        />
        <select
          id="enq-program"
          name="program"
          aria-label="Program of Interest"
          value={form.program}
          onChange={(e) => setForm({ ...form, program: e.target.value })}
          className={inputCls}
        >
          <option>B.Tech</option>
          <option>M.Tech</option>
          <option>MBA</option>
          <option>General Query</option>
        </select>
      </div>
      <textarea
        id="enq-message"
        name="message"
        aria-label="Message"
        rows={4}
        placeholder="Your message or enquiry *"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className={inputCls}
      />
      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="bg-brand-blue px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-blue-dark disabled:opacity-60"
      >
        {loading ? 'Submitting...' : 'Submit Enquiry'}
      </button>
    </form>
  );
}
