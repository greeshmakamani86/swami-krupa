'use client';

import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';

interface ServiceCardProps {
  icon: IconType;
  title: string;
  description: string;
}

export default function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="card-glow border border-amber/10"
    >
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-wood/10 text-wood">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mb-3 text-xl font-semibold text-wood">{title}</h3>
      <p className="mb-6 text-sm leading-7 text-[#5a4534]">{description}</p>
      <a href="tel:+919632913560" className="btn-secondary">
        Enquire Now
      </a>
    </motion.article>
  );
}
