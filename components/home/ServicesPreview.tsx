'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

const BOOKSY =
  'https://booksy.com/en-us/534283_divine-kutz-grooming-lounge_barber-shop_26844_charlotte#ba_s=seo'

const services = [
  {
    category: 'Signature cuts',
    items: [
      { name: "Men's Kut / Beard Maintenance", price: '$50+', time: '35 min' },
      { name: "Men's Kutz (No Beard)", price: '$45+', time: '30 min' },
      { name: "Women's Kut", price: '$45+', time: '30 min' },
      { name: 'Teen Kut (13 to 16)', price: '$40+', time: '30 min' },
      { name: "Kid's Kutz (12 & under)", price: '$30+', time: '20 min' },
    ],
  },
  {
    category: 'Shape ups',
    items: [
      { name: 'Shape Up with Beard', price: '$25+', time: '15 min' },
      { name: 'Shape Up / Hairline & Neck', price: '$20+', time: '15 min' },
    ],
  },
  {
    category: 'Color & specialty',
    items: [
      { name: "Men's Permanent Kut & Color", price: '$100+', time: '1h 30min' },
      { name: "Women's Kut & Color", price: '$125+', time: '1h 30min' },
    ],
  },
  {
    category: 'Add-ons',
    items: [
      { name: 'Hot Towel Shave', price: '$25+', time: '30 min' },
      { name: 'Exfoliating Facial', price: '$60+', time: '30 min' },
      { name: 'Eyebrow Arching', price: '$10+', time: '20 min' },
      { name: 'Shampoo, Condition & Blow Dry', price: '$15+', time: '10 min' },
    ],
  },
  {
    category: 'After hours',
    items: [
      { name: 'Evening (8:30pm to 10pm)', price: '$100+', time: '45 min' },
      { name: 'Late Night (10pm to Midnight)', price: '$150+', time: '45 min' },
    ],
  },
]

export default function ServicesPreview() {
  return (
    <section className="bg-dark-warm py-28 md:py-44">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left: title + picture, held in place while the menu scrolls */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[0.98] tracking-[-0.02em] text-cream"
            >
              The menu.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 max-w-sm font-body text-lg leading-relaxed text-cream"
            >
              Starting rates. Final price depends on hair type, length and detail. Every service books on Booksy.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="relative mt-10 hidden aspect-[4/5] overflow-hidden lg:block"
            >
              <Image
                src="/gallery/gallery-3.jpg"
                alt="Fade with a hard part and beard line-up at Divine Kutz"
                fill
                className="object-cover"
                sizes="30vw"
              />
            </motion.div>
          </div>
        </div>

        {/* Right: the price board */}
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2 lg:col-span-8">
          {services.map(({ category, items }, ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (ci % 2) * 0.08 }}
            >
              <h3 className="font-display text-2xl font-bold text-gold md:text-3xl">{category}</h3>
              <ul className="mt-5 space-y-1">
                {items.map(({ name, price, time }) => (
                  <li key={name}>
                    <a
                      href={BOOKSY}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group -mx-3 flex items-baseline justify-between gap-4 px-3 py-3 transition-colors duration-200 hover:bg-cream/[0.06]"
                    >
                      <span>
                        <span className="block font-body text-base text-cream">{name}</span>
                        <span className="block font-body text-sm text-cream-muted">{time}</span>
                      </span>
                      <span className="font-display text-xl font-bold text-cream transition-colors group-hover:text-gold-light">
                        {price}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
          <div className="flex items-end">
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 bg-gold px-7 py-4 font-body text-sm font-bold uppercase tracking-[0.16em] text-onyx transition-colors hover:bg-gold-light"
            >
              Full service menu
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
