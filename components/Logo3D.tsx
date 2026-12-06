'use client'

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'

/*
  The shop's real logo, cut off its black square and pressed into a gold medallion:
  a stack of darker copies behind the face gives it thickness, a light sweep runs
  across the metal, and the whole piece tilts toward the cursor (gentle idle sway on touch).
*/

const DEPTH = 22 // extrusion layers, 1.25px apart

export default function Logo3D({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rx = useSpring(useTransform(py, [-1, 1], [16, -16]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(px, [-1, 1], [-22, 22]), { stiffness: 120, damping: 18 })
  const sheenX = useTransform(ry, [-22, 22], ['-60%', '60%'])

  useEffect(() => {
    if (reduce) return
    let raf = 0
    let pointerAt = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      px.set(Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width * 0.9))))
      py.set(Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height * 0.9))))
      pointerAt = performance.now()
    }
    const idle = (t: number) => {
      if (t - pointerAt > 2500) {
        px.set(Math.sin(t / 1900) * 0.55)
        py.set(Math.sin(t / 2700) * 0.3)
      }
      raf = requestAnimationFrame(idle)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(idle)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [reduce, px, py])

  return (
    <div ref={ref} className={`relative aspect-[926/765] [perspective:1100px] ${className}`}>
      <motion.div
        className="absolute inset-0 [transform-style:preserve-3d]"
        style={{ rotateX: reduce ? 0 : rx, rotateY: reduce ? 0 : ry }}
      >
        {/* Thickness: darker gold copies stepped back in depth */}
        {Array.from({ length: DEPTH }).map((_, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src="/logo/logo-edge.png"
            alt=""
            aria-hidden
            draggable={false}
            className="absolute inset-0 h-full w-full select-none"
            style={{
              transform: `translateZ(${-(i + 1) * 1.25}px)`,
              filter: `brightness(${1 - i * 0.035})`,
            }}
          />
        ))}

        {/* Face */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo/logo-transparent.png"
          alt="Divine Kutz Grooming Lounge logo"
          draggable={false}
          className="absolute inset-0 h-full w-full select-none"
          style={{ transform: 'translateZ(0.5px)', filter: 'saturate(1.08) contrast(1.06)' }}
        />

        {/* Light catching the metal, clipped to the logo's own shape */}
        <div
          aria-hidden
          className="absolute inset-0 overflow-hidden mix-blend-overlay"
          style={{
            transform: 'translateZ(1px)',
            WebkitMaskImage: 'url(/logo/logo-mask.png)',
            maskImage: 'url(/logo/logo-mask.png)',
            WebkitMaskSize: '100% 100%',
            maskSize: '100% 100%',
          }}
        >
          <motion.div
            className="absolute -inset-y-0 -left-1/2 w-[200%]"
            style={{
              x: reduce ? 0 : sheenX,
              background:
                'linear-gradient(105deg, transparent 38%, rgba(255,246,214,0.95) 48%, rgba(255,255,255,1) 50%, rgba(255,246,214,0.95) 52%, transparent 62%)',
            }}
          />
        </div>
      </motion.div>

      {/* Contact shadow on the floor under the medallion */}
      <div
        aria-hidden
        className="absolute left-[12%] right-[12%] -bottom-[6%] h-[8%] rounded-[50%] bg-black/60 blur-2xl"
      />
    </div>
  )
}
