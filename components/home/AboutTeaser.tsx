'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

const up = (d: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, delay: d },
})

export default function AboutTeaser() {
  return (
    <section className="relative overflow-hidden bg-onyx py-28 md:py-44">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        <motion.div {...up(0)} className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
          <Image
            src="/team/owner.jpg"
            alt="John Simpson, owner and master barber at Divine Kutz"
            fill
            className="object-cover object-center grayscale transition-all duration-700 hover:scale-[1.03] hover:grayscale-0"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </motion.div>

        <div className="lg:col-span-6 lg:col-start-7">
          <motion.h2
            {...up(0.05)}
            className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[0.98] tracking-[-0.02em] text-cream"
          >
            Thirty years of pure craft.
          </motion.h2>
          <motion.p {...up(0.12)} className="mt-8 max-w-xl font-body text-lg leading-relaxed text-cream">
            John Simpson, owner of Divine Kutz, has spent over 30 years mastering men&apos;s, women&apos;s
            and kids&apos; styles. As a licensed master barber, his passion for the craft drives every cut.
          </motion.p>
          <motion.blockquote
            {...up(0.2)}
            className="mt-8 max-w-xl font-display text-2xl italic leading-snug text-gold md:text-3xl"
          >
            &ldquo;My goal is always customer satisfaction, and keeping you looking your best.&rdquo;
          </motion.blockquote>
          <motion.p {...up(0.26)} className="mt-4 font-body text-base text-cream-muted">
            John Simpson, owner and master barber
          </motion.p>
          <motion.div {...up(0.32)} className="mt-10">
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 bg-cream/10 px-6 py-4 font-body text-sm font-semibold text-cream transition-colors duration-300 hover:bg-gold hover:text-onyx"
            >
              Our story
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
