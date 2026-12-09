'use client';
import React, { useState } from 'react';
import { sendEnquiryEmail, getSiteThankYouUrl } from '@/lib/mailer';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  function update(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await sendEnquiryEmail({
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message || 'Site visit enquiry from Tamara Valley page',
        subject: 'Little England - Tamara Valley Visit Request',
      });
      setSent(true);
      setForm({ name: '', phone: '', email: '', message: '' });
      setTimeout(() => {
        window.location.href = getSiteThankYouUrl();
      }, 1500);
    } catch {
      setError('Failed to send request. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="glass-card">
      <h3 className="mb-3">Schedule a Visit</h3>
      {error && <div className="alert alert-danger py-2 small">{error}</div>}
      {sent ? (
        <div className="alert alert-success">Thank you — we will contact you shortly.</div>
      ) : (
        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input name="name" value={form.name} onChange={update} className="form-control" disabled={loading} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input name="phone" value={form.phone} onChange={update} className="form-control" disabled={loading} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input name="email" type="email" value={form.email} onChange={update} className="form-control" disabled={loading} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea name="message" value={form.message} onChange={update} className="form-control" rows={4} disabled={loading}></textarea>
          </div>
          <div className="d-flex justify-content-end">
            <button className="btn btn-success" type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Schedule a Visit'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
