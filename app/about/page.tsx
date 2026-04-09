'use client';

import { motion } from 'framer-motion';

const craftspeople = [
  { name: 'Mr. Anantayya Acharya', role: 'Master Craftsman', note: 'Founder and lead artisan with decades of experience in custom woodwork, furniture, and interior carpentry.', image: '/images/mams.png' }
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[url('https://picsum.photos/1600/900?wood+grain')] bg-cover bg-center py-24 text-sand">
        <div className="absolute inset-0 bg-wood/80" />
        <div className="container relative text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber">About Us</p>
          <h1 className="text-4xl font-semibold md:text-5xl">About Us</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#f6e5d3] md:text-lg">
            Swami Krupa Wood Works is a family-run carpentry studio rooted in Jarkala Mundli, delivering custom woodworking solutions across furniture, interiors, and architectural elements.
          </p>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-wood">Our story</p>
            <h2 className="text-3xl font-semibold text-wood">Family craftsmanship for modern homes</h2>
            <p className="max-w-3xl text-sm leading-8 text-[#5a4534]">
              With decades of experience in carpentry, our team blends traditional techniques with contemporary design. Every project is planned to deliver beauty, durability, and functionality.
            </p>
            <p className="max-w-3xl text-sm leading-8 text-[#5a4534]">
              We specialize in custom furniture, wooden doors and windows, modular kitchens, flooring, and restoration. Our process is hands-on and customer-focused, so your vision is built exactly as you imagine.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-[32px] bg-amber/10 p-8">
              <p className="mb-3 text-lg font-semibold text-wood">20+ Years</p>
              <p className="text-sm text-[#5a4534]">Crafting high-end carpentry projects for residential and commercial clients.</p>
            </div>
            <div className="rounded-[32px] bg-white p-8 shadow-soft">
              <p className="mb-3 text-lg font-semibold text-wood">500+ Projects</p>
              <p className="text-sm text-[#5a4534]">Completed beautiful interiors, kitchens, flooring, and specialty wood installations.</p>
            </div>
            <div className="rounded-[32px] bg-white p-8 shadow-soft">
              <p className="mb-3 text-lg font-semibold text-wood">100+ Happy Clients</p>
              <p className="text-sm text-[#5a4534]">Satisfied customers praise our quality, communication, and on-time delivery.</p>
            </div>
            <div className="rounded-[32px] bg-amber/10 p-8">
              <p className="mb-3 text-lg font-semibold text-wood">Dedicated Team</p>
              <p className="text-sm text-[#5a4534]">A skilled team working closely with clients from concept through installation.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wood py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-wood">Meet the craftsmen</p>
            <h2 className="text-3xl font-semibold text-wood">The artisans behind every project</h2>
          </div>
          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              {craftspeople.map((person) => (
                <motion.article key={person.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[32px] bg-white p-8 shadow-soft">
                  <div className="mb-5 h-56 overflow-hidden rounded-[28px] bg-cover bg-center">
                    <img src={person.image} alt={person.name} className="h-full w-full object-cover" />
                  </div>
                  <h3 className="text-2xl font-semibold text-wood">{person.name}</h3>
                  <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber">{person.role}</p>
                  <p className="text-sm leading-7 text-[#5a4534]">{person.note}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-wood">Our values</p>
          <h2 className="text-3xl font-semibold text-wood">Built on principles that matter</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {['Quality', 'Craftsmanship', 'Honesty', 'Timely Delivery'].map((value) => (
            <div key={value} className="rounded-[28px] bg-white p-8 text-center shadow-soft">
              <p className="text-xl font-semibold text-wood">{value}</p>
              <p className="mt-3 text-sm leading-7 text-[#5a4534]">{value === 'Quality' ? 'Premium materials and finishes' : value === 'Craftsmanship' ? 'Attention to every detail' : value === 'Honesty' ? 'Transparent pricing and communication' : 'Projects completed on schedule'}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
