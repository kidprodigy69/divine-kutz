import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import nodemailer from 'nodemailer'

// MILO standard contact route (engine/templates/contact_route.ts, wired by engine/activate_forms.py).
// Saves the fill to the hub table, then emails it from the Onyx Gmail:
//   NOTIFY_TO set   -> TO the owner, BCC Miles (NOTIFY_BCC)
//   NOTIFY_TO blank -> TO Miles only, until the owner's email is known
// No Supabase env (unsold demo) -> 503, and the form shows its "please call us" fallback.
const TABLE = 'divine_kutz_contact_submissions'
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
const label = (k: string) => k.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return NextResponse.json({ error: 'Form not active.' }, { status: 503 })
  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object' || !String(body.name ?? '').trim() || !String(body.email ?? '').trim()) {
    return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
  }

  const { error } = await createClient(url, key).from(TABLE).insert([body])
  if (error) {
    console.error('[contact] save failed', error)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }

  const to = process.env.NOTIFY_TO || process.env.NOTIFY_BCC
  if (to && process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    try {
      const host = request.headers.get('host') ?? 'your website'
      const lines = Object.entries(body)
        .filter(([k, v]) => k !== 'created_at' && v !== null && String(v).trim() !== '')
        .map(([k, v]) => [label(k), String(v)] as const)
      await nodemailer
        .createTransport({ service: 'gmail', auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD } })
        .sendMail({
          from: `"Website Contact Form" <${process.env.GMAIL_USER}>`,
          to,
          bcc: process.env.NOTIFY_TO ? process.env.NOTIFY_BCC || undefined : undefined,
          replyTo: String(body.email),
          subject: `New message from ${String(body.name).trim()} (${host})`,
          text: lines.map(([k, v]) => `${k}: ${v}`).join('\n'),
          html: `<div style="font-family:Georgia,serif;color:#222"><h2 style="margin:0 0 16px">New website message</h2><table cellpadding="6">${lines
            .map(([k, v]) => `<tr><td style="color:#8a6d3b;vertical-align:top;white-space:nowrap"><strong>${esc(k)}</strong></td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
            .join('')}</table><p style="margin-top:20px;font-size:12px;color:#999">Hit reply to answer directly. Sent automatically from ${esc(host)}</p></div>`,
        })
    } catch (err) {
      console.error('[contact] email failed (row saved)', err)
    }
  }
  return NextResponse.json({ ok: true })
}
