'use client';

import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { motion } from 'framer-motion';

// Gallery images - premium woodwork projects
const galleryImages = [
  { src: '/images/IMG-20260324-WA0006.jpg', alt: 'Swami Krupa woodwork project 1' },
  { src: '/images/IMG-20260324-WA0019.jpg', alt: 'Swami Krupa woodwork project 2' },
  { src: '/images/IMG-20260324-WA0034.jpg', alt: 'Swami Krupa woodwork project 3' },
  { src: '/images/IMG-20260324-WA0035.jpg', alt: 'Swami Krupa woodwork project 4' },
  { src: '/images/IMG-20260324-WA0057.jpg', alt: 'Swami Krupa woodwork project 5' },
  { src: '/images/IMG-20260324-WA0066.jpg', alt: 'Swami Krupa woodwork project 6' }
];

export default function GalleryGrid() {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  return (
    <section className="container py-12">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((image, index) => (
          <motion.button
            key={image.src}
            onClick={() => setCurrentIndex(index)}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="group h-80 overflow-hidden rounded-lg bg-white shadow-soft"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
            />
          </motion.button>
        ))}
      </div>
      {currentIndex !== null ? (
        <Lightbox
          open
          close={() => setCurrentIndex(null)}
          slides={galleryImages.map((image) => ({ src: image.src, alt: image.alt }))}
          index={currentIndex}
        />
      ) : null}
    </section>
  );
}
