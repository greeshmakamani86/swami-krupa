'use client';

import { FaClock, FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa';

export default function ContactPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[url('https://picsum.photos/1600/900?wood+shop')] bg-cover bg-center py-24 text-sand">
        <div className="absolute inset-0 bg-wood/85" />
        <div className="container relative text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber">Get in Touch</p>
          <h1 className="text-4xl font-semibold md:text-5xl">Contact</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#f6e5d3] md:text-lg">
            Ready to begin your custom woodwork project? Reach out for a consultation or quote today.
          </p>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-10 xl:grid-cols-[1fr_1fr]">
          <div className="space-y-8">
            <div className="rounded-[32px] bg-white p-8 shadow-soft">
              <h2 className="mb-6 text-2xl font-semibold text-wood">Contact Information</h2>
              <div className="space-y-5 text-sm text-[#5c4330]">
                <div className="flex items-start gap-4">
                  <FaMapMarkerAlt className="mt-1 h-5 w-5 text-wood" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p>Swamikrupa House, Jarkala Mundli, 574101</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <FaPhone className="mt-1 h-5 w-5 text-wood" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p>+91 96329 13560</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <FaClock className="mt-1 h-5 w-5 text-wood" />
                  <div>
                    <p className="font-semibold">Working Hours</p>
                    <p>Monday–Saturday, 9am–6pm</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="tel:+919632913560" className="btn-primary flex-1 text-center">
                Call Us
              </a>
              <a
                href="https://wa.me/919632913560?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20services"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary flex-1 text-center"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
          <div className="rounded-[32px] bg-white p-0 overflow-hidden shadow-soft">
            <iframe
              title="Jarkala Mundli Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3906.812558379032!2d74.78998357571213!3d13.600117199503542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba38289775ec8d7%3A0x123456789abcdef0!2sJarkala%20Mundli%2C%20Karnataka%20574101!5e0!3m2!1sen!2sin!4v1700000000000"
              className="h-96 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
