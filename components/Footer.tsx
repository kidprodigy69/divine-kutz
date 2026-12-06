import Image from 'next/image'
import Link from 'next/link'
import { Phone, MapPin } from 'lucide-react'
import { InstagramIcon, FacebookIcon } from '@/components/SocialIcons'

export default function Footer() {
  return (
    <footer className="bg-onyx pb-20 md:pb-0">
      {/* Large editorial wordmark */}
      <div className="overflow-hidden">
        <p className="font-display text-[18vw] md:text-[12vw] font-black leading-none text-gold/15 text-center select-none py-2 tracking-tight whitespace-nowrap">
          DIVINE KUTZ
        </p>
      </div>

      {/* Content row */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10 md:gap-0">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <Image src="/logo/logo-transparent.png" alt="Divine Kutz" width={116} height={96} className="h-20 w-auto object-contain" />
          <p className="font-display text-xl italic text-gold">
            Charlotte&apos;s premier grooming lounge
          </p>
          <p className="font-body text-sm text-cream-muted leading-relaxed max-w-[220px] text-center md:text-left">
            Black-owned. Master Barber. 30+ Years of Excellence.
          </p>
          {/* Social */}
          <div className="flex items-center gap-4 mt-1">
            <a
              href="https://www.instagram.com/divine_kutz_grooming_lounge/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream-muted hover:text-gold transition-colors"
              aria-label="Instagram"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61552968092078&sk=photos"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream-muted hover:text-gold transition-colors"
              aria-label="Facebook"
            >
              <FacebookIcon size={18} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div className="flex flex-col items-center gap-3">
          <h2 className="font-display text-xl font-bold text-gold mb-1">Explore</h2>
          {[
            { href: '/', label: 'Home' },
            { href: '/about', label: 'About' },
            { href: '/services', label: 'Services' },
            { href: '/gallery', label: 'Gallery' },
            { href: '/reviews', label: 'Reviews' },
  { href: '/blog', label: 'Blog' },
            { href: '/contact', label: 'Contact' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="font-body text-sm text-cream hover:text-gold transition-colors"
            >
              {label}
            </Link>
          ))}
          <a
            href="https://booksy.com/en-us/534283_divine-kutz-grooming-lounge_barber-shop_26844_charlotte#ba_s=seo"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm font-semibold bg-gold text-onyx hover:bg-gold-light transition-colors px-5 py-3 mt-2"
          >
            Book on Booksy
          </a>
        </div>

        {/* Contact */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <h2 className="font-display text-xl font-bold text-gold mb-1">Contact</h2>
          <a
            href="tel:+19805987975"
            className="flex items-center gap-2 font-body text-sm text-cream-muted hover:text-gold transition-colors"
          >
            <Phone size={14} />
            (980) 598-7975
          </a>
          <a
            href="https://maps.google.com/?q=5513+Monroe+Rd+Charlotte+NC+28212"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-body text-sm text-cream-muted hover:text-gold transition-colors text-right"
          >
            <MapPin size={14} className="shrink-0" />
            5513 Monroe Rd, Charlotte, NC 28212
          </a>
          <div className="mt-3 text-right">
            <h2 className="font-display text-xl font-bold text-gold mb-1">Hours</h2>
            <p className="font-body text-sm text-cream-muted">Mon: Closed</p>
            <p className="font-body text-sm text-cream-muted">Tue: 11am – 5pm</p>
            <p className="font-body text-sm text-cream-muted">Wed: 9:30am – 5pm</p>
            <p className="font-body text-sm text-cream-muted">Thu: 9:30am – 6pm</p>
            <p className="font-body text-sm text-cream-muted">Fri: 9:30am – 7pm</p>
            <p className="font-body text-sm text-cream-muted">Sat: 9:30am – 6pm</p>
            <p className="font-body text-sm text-cream-muted">Sun: 10am – 3pm</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-charcoal py-5 px-6 flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="font-body text-sm text-cream-muted/60 text-center">
          © {new Date().getFullYear()} Divine Kutz Grooming Lounge. All rights reserved.{' '}
          <Link href="/privacy" className="hover:text-gold transition-colors underline-offset-2 hover:underline">
            Privacy Policy
          </Link>
        </p>
        <p className="font-body text-sm text-cream-muted/40 text-center">
          5513 Monroe Rd · Charlotte, NC 28212
        </p>
      </div>
    </footer>
  )
}
