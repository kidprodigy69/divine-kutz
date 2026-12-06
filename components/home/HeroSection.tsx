'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'
import { Star, Phone } from 'lucide-react'
import Logo3D from '@/components/Logo3D'
import OpenStatus from '@/components/OpenStatus'

const BOOKSY =
  'https://booksy.com/en-us/534283_divine-kutz-grooming-lounge_barber-shop_26844_charlotte#ba_s=seo'

const ease = [0.215, 0.61, 0.355, 1] as readonly [number, number, number, number]

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.25 + i * 0.09, ease } }),
}

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.16])
  const logoY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])

  return (
    <section ref={ref} className="relative min-h-svh overflow-hidden bg-onyx">
      {/* The lounge itself, full bleed */}
      <motion.div className="absolute inset-0" style={{ y: imageY, scale: imageScale }}>
        <Image
          src="/hero/hero-main.jpg"
          alt="Inside Divine Kutz Grooming Lounge on Monroe Road, Charlotte"
          fill
          priority
          className="object-cover object-[50%_60%]"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-onyx/75" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-onyx to-transparent" />

      <div className="relative z-10 mx-auto grid min-h-svh max-w-[1400px] grid-cols-1 items-center gap-6 px-6 pb-16 pt-28 md:px-10 lg:grid-cols-12 lg:gap-10 lg:pt-24">
        {/* 3D medallion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.86, rotateY: -35 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.4, ease }}
          style={{ y: logoY }}
          className="order-1 mx-auto w-[82vw] max-w-[420px] lg:order-2 lg:col-span-6 lg:w-full lg:max-w-[640px]"
        >
          <Logo3D />
        </motion.div>

        {/* Words */}
        <div className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-left">
          <motion.h1
            custom={0}
            variants={rise}
            initial="hidden"
            animate="visible"
            className="font-display font-black leading-[0.92] tracking-[-0.02em] text-cream text-[clamp(3rem,8vw,7.5rem)]"
          >
            Divine Kutz
          </motion.h1>
          <motion.p
            custom={1}
            variants={rise}
            initial="hidden"
            animate="visible"
            className="mt-2 font-display text-[clamp(1.5rem,3vw,2.5rem)] italic text-gold"
          >
            Grooming Lounge
          </motion.p>
          <motion.p
            custom={2}
            variants={rise}
            initial="hidden"
            animate="visible"
            className="mx-auto mt-6 max-w-md font-body text-lg leading-relaxed text-cream lg:mx-0"
          >
            Fades, shape-ups, color and hot towel shaves from a licensed master barber with 30+ years in
            the chair. 5513 Monroe Rd, Charlotte.
          </motion.p>

          <motion.div
            custom={3}
            variants={rise}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a
              href={BOOKSY}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-3 bg-gold px-8 py-4 font-body text-sm font-bold uppercase tracking-[0.18em] text-onyx transition-all duration-300 hover:bg-gold-light active:scale-[0.98] sm:w-auto"
            >
              Book on Booksy
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="tel:+19805987975"
              className="inline-flex w-full items-center justify-center gap-2 bg-cream/10 px-6 py-4 font-body text-sm font-semibold text-cream transition-colors duration-300 hover:bg-cream/20 active:scale-[0.98] sm:w-auto"
            >
              <Phone size={15} /> (980) 598-7975
            </a>
          </motion.div>

          <motion.div
            custom={4}
            variants={rise}
            initial="hidden"
            animate="visible"
            className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6 lg:justify-start"
          >
            <a
              href="https://maps.google.com/?cid=13202163927238241628"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-body text-sm text-cream hover:text-gold-light"
            >
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-gold text-gold" />
              ))}
              <span className="ml-1 font-semibold">5.0</span>
              <span className="text-cream-muted">on Google</span>
            </a>
            <OpenStatus />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
