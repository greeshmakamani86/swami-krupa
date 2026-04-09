'use client';

import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-5 right-5 z-50 rounded-full border-2 border-amber bg-wood p-4 shadow-soft transition hover:scale-105 md:bottom-8 md:right-8">
      <Link href="https://wa.me/919632913560" target="_blank" aria-label="Chat on WhatsApp" className="flex items-center gap-2 text-white">
        <FaWhatsapp className="h-5 w-5" />
        <span className="hidden text-sm md:inline">WhatsApp</span>
      </Link>
    </div>
  );
}
