'use client'

import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gold">

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 md:py-28 text-center">
                <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-onyx leading-[0.95] mb-10"
        >
          Book your throne.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://booksy.com/en-us/534283_divine-kutz-grooming-lounge_barber-shop_26844_charlotte#ba_s=seo"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-onyx hover:bg-charcoal text-cream font-body font-bold text-sm tracking-[0.16em] uppercase px-8 py-4 transition-all duration-300 active:scale-[0.98]"
          >
            Book on Booksy
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>

          <a
            href="tel:+19805987975"
            className="inline-flex items-center gap-2 bg-onyx/10 hover:bg-onyx/20 text-onyx font-body font-bold text-sm tracking-[0.16em] uppercase px-8 py-4 transition-all duration-300"
          >
            <Phone size={14} />
            (980) 598-7975
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="font-body text-base text-onyx mt-8"
        >
          Appointments required. After-hours sessions available. Free parking.
        </motion.p>
      </div>
    </section>
  )
}
