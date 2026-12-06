'use client'

import { motion } from 'framer-motion'

const facts = [
  { value: '30+', label: 'years behind the chair' },
  { value: '5.0', label: 'stars on Google, 18 reviews' },
  { value: 'Master', label: 'licensed master barber' },
  { value: 'Black-owned', label: 'on Monroe Rd since day one' },
]

export default function TrustBar() {
  return (
    <section aria-label="Why Divine Kutz" className="bg-charcoal">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-10 px-6 py-14 md:px-10 lg:grid-cols-4 lg:py-16">
        {facts.map(({ value, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          >
            <p className="font-display text-[clamp(1.75rem,3.4vw,3rem)] font-black leading-none text-gold">{value}</p>
            <p className="mt-3 font-body text-base text-cream">{label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
