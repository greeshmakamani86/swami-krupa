'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { GiWoodAxe } from 'react-icons/gi';

export default function Logo() {
  return (
    <Link href="/">
      <motion.div
        className="flex flex-col items-start gap-0.5 md:gap-1"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        {/* Icon and Name Container */}
        <div className="flex items-center gap-2 md:gap-2.5">
          {/* Wood Axe Icon */}
          <motion.div
            className="text-amber"
            whileHover={{ rotate: 12, scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            <GiWoodAxe className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
          </motion.div>

          {/* Business Name */}
          <motion.div
            className="font-display text-sm font-bold tracking-wide text-wood md:text-base"
            whileHover={{ color: '#C8973A' }}
            transition={{ duration: 0.3 }}
          >
            Swami Krupa
          </motion.div>
        </div>

        {/* Secondary Brand Name */}
        <motion.div
          className="pl-7 font-display text-xs font-semibold tracking-widest text-wood/70 md:pl-8 md:text-sm"
          whileHover={{ color: '#C8973A' }}
          transition={{ duration: 0.3 }}
        >
          WOOD WORKS
        </motion.div>

        {/* Tagline */}
        <motion.div
          className="mt-0.5 pl-7 font-body text-[10px] tracking-wide text-amber/60 md:pl-8 md:text-xs"
          whileHover={{ color: '#C8973A' }}
          transition={{ duration: 0.3 }}
        >
          Crafted With Wood. Built With Passion.
        </motion.div>
      </motion.div>
    </Link>
  );
}
