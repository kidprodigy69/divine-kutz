'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'

const perks = [
  'Leather lounge seating and gold-trimmed stations',
  'Complimentary drinks and snacks every visit',
  'Free parking right out front',
  'After-hours chairs for evenings and late nights',
]

export default function InteriorSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.04, 1])

  return (
    <section ref={ref} className="bg-dark-warm py-28 md:py-44">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden lg:col-span-7">
          <motion.div className="absolute inset-0" style={{ scale }}>
            <Image
              src="/hero/hero-secondary.jpg"
              alt="Divine Kutz lounge with gold barber chairs and the crown logo table"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[0.98] tracking-[-0.02em] text-cream"
          >
            A lounge built for royalty.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-6 font-body text-lg leading-relaxed text-cream"
          >
            Black and gold from the floor rug to the crown on the table. Sit back, grab a drink, and let the chair
            do the rest.
          </motion.p>
          <ul className="mt-8 space-y-3">
            {perks.map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.16 + i * 0.07 }}
                className="flex items-baseline gap-4 font-body text-base text-cream"
              >
                <span aria-hidden className="h-2 w-2 shrink-0 translate-y-[-2px] rotate-45 bg-gold" />
                {p}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
