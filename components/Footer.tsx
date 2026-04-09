import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' }
];

export default function Footer() {
  return (
    <footer className="border-t border-amber/15 bg-[#F4E9D8] py-12">
      <div className="container grid gap-12 lg:grid-cols-3">
        <div className="space-y-6">
          <p className="text-2xl font-semibold text-wood">Swami Krupa Wood Works</p>
          <p className="max-w-xl text-sm leading-7 text-[#4b3a2b]">
            Custom woodwork, elegant furniture, and artisanal carpentry for homes and businesses. Crafted with premium materials and built with passion.
          </p>
          <div className="flex items-center gap-4 text-wood">
            <Link href="https://wa.me/919632913560" aria-label="WhatsApp" className="transition hover:text-amber">
              <FaWhatsapp size={18} />
            </Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-wood">Navigation</p>
          <div className="space-y-3 text-sm text-[#4b3a2b]">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="block transition hover:text-amber">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-wood">Contact</p>
          <div className="space-y-3 text-sm text-[#4b3a2b]">
            <p>Swamikrupa House, Jarkala Mundli, 574101</p>
            <p>+91 96329 13560</p>
            <p>WhatsApp: +91 96329 13560</p>
          </div>
        </div>
      </div>
      <div className="container mt-10 border-t border-amber/10 pt-6 text-center text-xs uppercase tracking-[0.2em] text-[#5c4330]">
        © 2025 Swami Krupa Wood Works. All rights reserved.
      </div>
    </footer>
  );
}
