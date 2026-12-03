import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Divine Kutz Grooming Lounge',
  description: 'How Divine Kutz Grooming Lounge handles the information you send through this website.',
  alternates: { canonical: '/privacy' },
}

const sections: { heading: string; body: React.ReactNode }[] = [
  {
    heading: 'What we collect',
    body: (
      <>
        <p>
          This website collects information only when you fill out the contact form on our Contact page. The form asks for
          your name, email address, phone number (optional), the service you are interested in (optional) and your message.
          We also record the date and time you sent it.
        </p>
        <p>
          We do not ask for payment details on this website. Appointments are booked on Booksy, which is a separate website
          with its own privacy policy.
        </p>
      </>
    ),
  },
  {
    heading: 'Why we use it',
    body: (
      <p>
        We use what you send for one purpose: to read your message and get back to you about it. We do not sell it, and we do
        not add you to a mailing list.
      </p>
    ),
  },
  {
    heading: 'Who sees it and where it goes',
    body: (
      <>
        <p>
          When you send the form, your submission is saved in a database run by Supabase and emailed through Google&apos;s
          Gmail service to Onyx Media Group, the company that builds and manages this website for Divine Kutz, so it can be
          passed on and answered. The website itself is hosted by Vercel.
        </p>
        <p>We do not share your information with anyone else unless the law requires it.</p>
      </>
    ),
  },
  {
    heading: 'Third-party content on this site',
    body: (
      <p>
        Our home and Contact pages show an embedded Google Map so you can find the shop. When that map loads, Google may
        collect information from your browser under Google&apos;s own privacy policy. Links to Booksy, Instagram and
        Facebook take you to those sites, which have their own policies.
      </p>
    ),
  },
  {
    heading: 'Cookies',
    body: (
      <p>
        This website does not use analytics, advertising or tracking cookies, and it does not set cookies of its own. The
        embedded Google Map may set its own cookies when it loads.
      </p>
    ),
  },
  {
    heading: 'Your choices',
    body: (
      <p>
        If you want us to correct or delete what you sent through the form, call or text us at{' '}
        <a href="tel:+19805987975" className="text-gold hover:underline">
          (980) 598-7975
        </a>{' '}
        or ask in person at 5513 Monroe Rd, Charlotte, NC 28212, and we will take care of the request.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <div className="bg-onyx min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-14 border-b border-gold/25 pb-8">
          <p className="mb-3 font-body text-xs uppercase tracking-luxury text-gold">Divine Kutz Grooming Lounge</p>
          <h1 className="font-display text-4xl text-cream sm:text-6xl">Privacy Policy</h1>
          <p className="mt-4 font-body text-sm text-cream-muted">Effective December 2, 2026</p>
        </div>

        <div className="space-y-12">
          {sections.map(({ heading, body }) => (
            <section key={heading}>
              <h2 className="mb-4 font-display text-2xl text-cream">{heading}</h2>
              <div className="space-y-4 font-body text-sm leading-relaxed text-cream-muted">{body}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
