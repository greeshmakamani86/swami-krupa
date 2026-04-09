'use client';

import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

const services = [
  'Custom Furniture',
  'Doors & Windows',
  'Modular Kitchen',
  'Interior Woodwork',
  'Wooden Flooring',
  'Repairs & Restoration'
];

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: services[0], message: '' });

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log('Contact form submission:', form);
    toast.success('Thanks! Your message has been received.');
    setForm({ name: '', phone: '', email: '', service: services[0], message: '' });
    // TODO: Connect this form to EmailJS, Nodemailer, or a backend endpoint for production.
  }

  return (
    <div className="card-glow p-8">
      <Toaster position="top-right" />
      <h3 className="mb-4 text-2xl font-semibold text-wood">Send a Quote Request</h3>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-[#4b3a2b]">
            <span>Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-3xl border border-amber/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-wood"
            />
          </label>
          <label className="space-y-2 text-sm text-[#4b3a2b]">
            <span>Phone</span>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              className="w-full rounded-3xl border border-amber/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-wood"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-[#4b3a2b]">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-3xl border border-amber/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-wood"
            />
          </label>
          <label className="space-y-2 text-sm text-[#4b3a2b]">
            <span>Service Required</span>
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              className="w-full rounded-3xl border border-amber/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-wood"
            >
              {services.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="space-y-2 text-sm text-[#4b3a2b]">
          <span>Message</span>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            required
            className="w-full rounded-3xl border border-amber/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-wood"
          />
        </label>
        <button type="submit" className="btn-primary w-full">
          Submit Request
        </button>
      </form>
    </div>
  );
}
