'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Miles Dailey',
    rating: 5,
    text: 'Great communication and overall service. Always walk out feeling fresh.',
    price: null,
  },
  {
    name: 'Richard Tillman',
    rating: 5,
    text: 'The best barber in Charlotte NC. No questions asked.',
    price: null,
  },
  {
    name: 'Davon Kelley',
    rating: 5,
    text: 'Finally found a barber in the Charlotte area. Great skills and really comes through.',
    price: '$30–40',
  },
  {
    name: 'Tenee Learson',
    rating: 5,
    text: 'I highly recommend this great barber. Five stars across the board. Worth every penny.',
    price: '$40–50',
  },
  {
    name: 'gilbert dow',
    rating: 5,
    text: 'Always keep me and my lil guy with a fresh cut. Big 5 stars from us.',
    price: null,
  },
  {
    name: 't scott',
    rating: 5,
    text: 'Very professional. Clean shop, great energy, perfect cut every time.',
    price: null,
  },
]

export default function TestimonialsSection() {
  const [lead, ...rest] = [reviews[1], ...reviews.filter((_, i) => i !== 1)]
  return (
    <section className="bg-charcoal py-28 md:py-44">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[0.98] tracking-[-0.02em] text-cream"
          >
            What Charlotte says.
          </motion.h2>
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-10"
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, j) => (
                <Star key={j} size={18} className="fill-gold text-gold" />
              ))}
            </div>
            <blockquote className="mt-5 font-display text-2xl italic leading-snug text-gold md:text-4xl">
              &ldquo;{lead.text}&rdquo;
            </blockquote>
            <figcaption className="mt-5 font-body text-base text-cream">{lead.name}, Google review</figcaption>
          </motion.figure>
          <motion.a
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            href="https://maps.google.com/?cid=13202163927238241628"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-3 bg-cream/10 px-6 py-4 font-body text-sm font-semibold text-cream transition-colors duration-300 hover:bg-gold hover:text-onyx"
          >
            All reviews on Google
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </motion.a>
        </div>

        <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7">
          {rest.map(({ name, text }, i) => (
            <motion.li
              key={name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08 }}
              className="bg-onyx/70 p-7 transition-colors duration-300 hover:bg-onyx"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={13} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-4 font-body text-base leading-relaxed text-cream">&ldquo;{text}&rdquo;</p>
              <p className="mt-4 font-body text-sm text-cream-muted">{name}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
