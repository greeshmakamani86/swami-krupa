'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';
import Logo from './Logo';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-amber/15 bg-sand/95 backdrop-blur-xl">
      <div className="container flex items-center justify-between py-3 md:py-4">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm uppercase tracking-[0.2em] text-charcoal transition hover:text-wood">
              {item.label}
            </Link>
          ))}
        </nav>
        <button className="md:hidden text-wood" onClick={() => setOpen((prev) => !prev)} aria-label="Toggle navigation">
          {open ? <FiX className="h-7 w-7" /> : <FiMenu className="h-7 w-7" />}
        </button>
      </div>
      {open ? (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="overflow-hidden border-t border-amber/15 bg-sand/95 md:hidden"
        >
          <div className="space-y-4 px-6 py-4">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block text-base uppercase tracking-[0.2em] text-charcoal hover:text-wood">
                {item.label}
              </Link>
            ))}
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}
