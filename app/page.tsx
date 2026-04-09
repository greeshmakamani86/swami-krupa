'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaHammer, FaCouch, FaDoorClosed, FaLeaf, FaTools, FaWarehouse } from 'react-icons/fa';
import ServiceCard from '../components/ServiceCard';

const serviceData = [
  { icon: FaCouch, title: 'Custom Furniture', description: 'Sofas, beds, wardrobes, tables, and chairs shaped to your vision.' },
  { icon: FaDoorClosed, title: 'Doors & Windows', description: 'Timeless wooden doors, window frames, and sliding panels crafted with precision.' },
  { icon: FaLeaf, title: 'Interior Woodwork', description: 'Elegant decor, paneling, false ceilings, and specialty furniture accents.' },
  { icon: FaWarehouse, title: 'Modular Kitchens', description: 'Tailored kitchen setups with premium joinery and modern storage solutions.' },
  { icon: FaHammer, title: 'Wooden Flooring', description: 'Hardwood and engineered wood flooring finished for rich warmth and durability.' },
  { icon: FaTools, title: 'Repairs & Restoration', description: 'Furniture restoration and repair that protects your heritage pieces.' }
];

const testimonials = [
  {
    quote: 'Swami Krupa delivered beautiful custom shelving and a solid teak dining table. The finish and fit were perfect.',
    name: 'Priya R.',
    location: 'Udupi'
  },
  {
    quote: 'Our new wooden staircase and railing exceeded expectations. The team was responsive and timely.',
    name: 'Anil K.',
    location: 'Mangalore'
  },
  {
    quote: 'Exceptional craftsmanship on our kitchen cabinets and wardrobes. Highly recommended for custom carpentry.',
    name: 'Sangeeta M.',
    location: 'Bangalore'
  }
];

export default function HomePage() {
  return (
    <div>
      <section
        className="relative overflow-hidden bg-cover bg-center text-sand"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600')" }}
      >
        {/* TODO: Replace with your actual workshop photo */}
        <div className="absolute inset-0 bg-[rgba(44,24,8,0.55)] md:bg-[rgba(44,24,8,0.55)]" />
        <div className="absolute inset-0 bg-[rgba(20,10,4,0.70)] md:hidden" />
        <div className="container relative py-28 text-center md:py-32">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl">
            <p className="mb-6 text-sm uppercase tracking-[0.35em] text-amber md:text-amber">Premium Carpentry</p>
            <h1 className="mb-6 text-[2.2rem] font-semibold leading-tight text-white md:text-4xl md:text-sand" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
              Crafted With Wood. Built With Passion.
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-base leading-8 text-white md:text-[#f6e5d3] md:text-lg" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
              Custom woodwork and carpentry for furniture, doors, interiors, kitchens, and restoration with a warm artisanal touch.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row md:flex-row">
              <Link href="#gallery" className="btn-primary w-full sm:w-auto md:w-auto">View Our Work</Link>
              <a
                href="https://wa.me/919632913560?text=Hi%2C%20I%20would%20like%20to%20get%20a%20quote%20from%20Swami%20Krupa%20Wood%20Works"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary w-full sm:w-auto md:w-auto"
              >
                Get a Quote
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-wood">Services</p>
          <h2 className="text-3xl font-semibold text-wood">What we build for you</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {serviceData.map((service) => (
            <ServiceCard key={service.title} icon={service.icon} title={service.title} description={service.description} />
          ))}
        </div>
      </section>

      <section className="section-wood py-16">
        <div className="container text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-wood">Why Choose Us</p>
          <h2 className="mb-10 text-3xl font-semibold text-wood">Artisan quality you can trust</h2>
          <div className="grid gap-6 md:grid-cols-4">
            {['20+ Years Experience', '100% Custom Work', 'Quality Materials', 'On-Time Delivery'].map((item) => (
              <div key={item} className="rounded-[32px] bg-white/90 p-8 text-left shadow-soft ring-1 ring-amber/10">
                <p className="text-xl font-semibold text-wood">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16" id="gallery">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-wood">Featured Gallery</p>
          <h2 className="text-3xl font-semibold text-wood">Recent projects and finishes</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            '/images/IMG-20260324-WA0006.jpg',
            '/images/IMG-20260324-WA0019.jpg',
            '/images/IMG-20260324-WA0034.jpg',
            '/images/IMG-20260324-WA0035.jpg',
            '/images/IMG-20260324-WA0057.jpg',
            '/images/IMG-20260324-WA0066.jpg'
          ].map((src, index) => (
            <div key={index} className="group overflow-hidden rounded-[28px] bg-[#fdf7ef] shadow-soft">
              <img
                src={src}
                alt={`Featured woodwork ${index + 1}`}
                className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#fff1df] py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-wood">Testimonials</p>
            <h2 className="text-3xl font-semibold text-wood">Customer reviews</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <motion.div key={item.name} whileHover={{ y: -4 }} className="rounded-[28px] bg-white p-8 shadow-soft">
                <p className="mb-6 text-sm leading-7 text-[#5c4330]">“{item.quote}”</p>
                <p className="font-semibold text-wood">{item.name}</p>
                <p className="text-sm text-[#7a5d42]">{item.location}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="rounded-[36px] bg-wood px-8 py-12 text-center text-sand shadow-soft sm:px-12">
          <h2 className="text-3xl font-semibold">Ready to start your project?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#f5e3c7]">
            Reach out today for a free consultation and design plan tailored to your home or business.
          </p>
          <Link href="/contact" className="mt-8 inline-flex rounded-full bg-amber px-8 py-3 text-sm font-semibold text-wood transition hover:bg-[#b37b24]">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
