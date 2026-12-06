'use client'

import { useEffect, useState } from 'react'

// Booksy hours (business_facts.json). Minutes from midnight, Sunday = 0. Monday closed.
const HOURS: Record<number, [number, number] | null> = {
  0: [600, 900],
  1: null,
  2: [660, 1020],
  3: [570, 1020],
  4: [570, 1080],
  5: [570, 1140],
  6: [570, 1080],
}
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function fmt(min: number) {
  const h = Math.floor(min / 60)
  const m = min % 60
  const h12 = ((h + 11) % 12) + 1
  return `${h12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`
}

function status(): { open: boolean; text: string } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  const now = Number(get('hour')) * 60 + Number(get('minute'))
  const today = HOURS[day]
  if (today && now >= today[0] && now < today[1]) {
    return { open: true, text: `Open now until ${fmt(today[1])}` }
  }
  if (today && now < today[0]) return { open: false, text: `Opens today at ${fmt(today[0])}` }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    const h = HOURS[d]
    if (h) return { open: false, text: `Closed now. Opens ${i === 1 ? 'tomorrow' : DAY[d]} at ${fmt(h[0])}` }
  }
  return { open: false, text: 'See hours' }
}

export default function OpenStatus({ className = '' }: { className?: string }) {
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null)
  useEffect(() => {
    setS(status())
    const id = setInterval(() => setS(status()), 60_000)
    return () => clearInterval(id)
  }, [])
  return (
    <p className={`inline-flex items-center gap-2.5 font-body text-sm text-cream ${className}`} aria-live="polite">
      <span className="relative flex h-2.5 w-2.5">
        {s?.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${s?.open ? 'bg-emerald-400' : 'bg-gold'}`} />
      </span>
      {s ? s.text : 'Open Tuesday to Sunday'}
    </p>
  )
}
