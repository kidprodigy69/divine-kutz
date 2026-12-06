'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

// Uneven wall: each print at its own size on a 12-column grid.
const works = [
  { src: '/gallery/IMG_8459.JPG', alt: '360 waves with a skin fade', cap: 'Waves & skin fade', cls: 'col-span-12 md:col-span-5 md:row-span-2 aspect-[4/5] md:aspect-auto' },
  { src: '/gallery/IMG_7069.JPG', alt: 'Kid’s cut with a freehand design', cap: 'Freehand design', cls: 'col-span-6 md:col-span-4 aspect-[4/5]' },
  { src: '/gallery/IMG_8456.JPG', alt: 'Taper with a full beard line-up', cap: 'Taper & beard', cls: 'col-span-6 md:col-span-3 aspect-[3/4] md:mt-16' },
  { src: '/portfolio/work-sample-4.jpg', alt: 'Locs styled up with a clean taper', cap: 'Locs & taper', cls: 'col-span-6 md:col-span-3 aspect-[3/4]' },
  { src: '/gallery/gallery-6.jpg', alt: 'Blonde curl top with a part design', cap: 'Color & design', cls: 'col-span-6 md:col-span-4 aspect-[4/5] md:-mt-16' },
  { src: '/gallery/gallery-2.jpg', alt: 'Braids with a fresh line-up', cap: 'Braids & line-up', cls: 'col-span-6 md:col-span-4 aspect-[4/5]' },
  { src: '/gallery/gallery-5.jpg', alt: 'Little guy’s first fade', cap: 'Kids’ kutz', cls: 'col-span-6 md:col-span-4 aspect-[4/5] md:mt-12' },
  { src: '/portfolio/work-sample-1.jpg', alt: 'Curly top with a drop fade', cap: 'Curls & drop fade', cls: 'col-span-12 md:col-span-4 aspect-[4/5] md:aspect-[4/5]' },
]

export default function WorkSamples() {
  return (
    <section className="bg-onyx py-28 md:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[0.98] tracking-[-0.02em] text-cream"
          >
            Fresh out the chair.
          </motion.h2>
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-3 self-start bg-cream/10 px-6 py-4 font-body text-sm font-semibold text-cream transition-colors duration-300 hover:bg-gold hover:text-onyx md:self-auto"
          >
            Full gallery
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-12 gap-3 md:gap-5">
          {works.map(({ src, alt, cap, cls }, i) => (
            <motion.figure
              key={src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
              className={`group relative overflow-hidden bg-charcoal ${cls}`}
            >
              <Image
                src={src}
                alt={`${alt}, Divine Kutz Charlotte`}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-onyx/80 px-4 py-3 font-body text-sm text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {cap}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
