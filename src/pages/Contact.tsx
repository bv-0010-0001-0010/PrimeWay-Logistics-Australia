import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react'
import SEO from '../components/SEO'
import { Reveal, SectionHeading } from '../components/Section'
import { PageHeader } from './About'
import QuoteForm from '../components/QuoteForm'

const details = [
  {
    icon: Phone,
    label: 'Call us',
    value: '0469 886 034',
    sub: 'Mon–Fri, 7am–7pm AEST',
    href: 'tel:+610469886034',
  },
  {
    icon: Mail,
    label: 'Email us',
    value: 'info@primewaylogisticsaustralia.com.au',
    sub: 'We reply within 2 business hours',
    href: 'mailto:info@primewaylogisticsaustralia.com.au',
  },
  {
    icon: MapPin,
    label: 'Head office',
    value: '142 Abell Road, Marsden Park',
    sub: 'New South Wales, 2765, Australia',
    href: 'https://maps.google.com/?q=120+Logistics+Drive+Truganina+VIC+3029',
  },
]

const hours = [
  { day: 'Monday – Friday', time: '7:00 AM – 7:00 PM' },
  { day: 'Saturday', time: '8:00 AM – 2:00 PM' },
  { day: 'Sunday', time: 'Closed' },
  { day: 'Live Tracking & Support', time: '24 / 7' },
]

export default function Contact() {
  return (
    <div className="pt-[72px]">
      <SEO
        title="Contact PrimeWay Logistics Australia"
        description="Get in touch with PrimeWay Logistics Australia. Call 0469 886 034, email our freight team, visit our Melbourne head office, or request a free quote online."
        path="/contact"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: 'PrimeWay Logistics Australia',
          telephone: '+61-1300-776-339',
          email: 'info@primewaylogisticsaustralia.com.au',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '142 Abell Road',
            addressLocality: 'Marsden Road',
            addressRegion: 'NSW',
            postalCode: '2765',
            addressCountry: 'AU',
          },
          openingHours: ['Mo-Fr 07:00-19:00', 'Sa 08:00-14:00'],
        }}
      />

      <PageHeader
        eyebrow="Contact"
        title="Let’s move your freight forward"
        intro="Speak with our logistics specialists, request a tailored quote, or visit our national distribution hub. We’re ready to help your business move."
      />

      {/* Contact detail cards */}
      <section className="bg-offwhite dark:bg-navy-deep py-20">
        <div className="container-px">
          <div className="grid md:grid-cols-3 gap-6">
            {details.map((d, i) => (
              <Reveal key={d.label} delay={i * 0.08}>
                <a
                  href={d.href}
                  target={d.icon === MapPin ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group block h-full rounded-2xl bg-cardwhite dark:bg-navy/40 border border-hairline dark:border-white/10 p-8 shadow-card hover:shadow-cardhover transition-all hover:-translate-y-1"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-navy-gradient text-white shadow-glow">
                    <d.icon className="h-6 w-6" />
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-orange">{d.label}</p>
                  <p className="mt-2 font-heading font-semibold text-lg text-ink dark:text-white break-words group-hover:text-orange transition-colors">
                    {d.value}
                  </p>
                  <p className="mt-1 text-sm text-muted dark:text-white/60">{d.sub}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form + hours/map */}
      <section className="bg-sand dark:bg-navy py-24">
        <div className="container-px">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Quote / contact form */}
            <Reveal>
              <div className="rounded-2xl bg-cardwhite dark:bg-navy-deep border border-hairline dark:border-white/10 p-8 shadow-card">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-orange/10 text-orange">
                    <MessageSquare className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-ink dark:text-white">Request a free quote</h3>
                    <p className="text-sm text-muted dark:text-white/60">Tell us about your shipment and we’ll be in touch.</p>
                  </div>
                </div>
                <div className="mt-8">
                  <QuoteForm />
                </div>
              </div>
            </Reveal>

            {/* Hours + map */}
            <div className="space-y-8">
              <Reveal delay={0.1}>
                <div className="rounded-2xl bg-navy-gradient text-white p-8 shadow-card">
                  <div className="flex items-center gap-3">
                    <Clock className="h-6 w-6 text-orange" />
                    <h3 className="font-heading font-bold text-xl">Business hours</h3>
                  </div>
                  <ul className="mt-6 divide-y divide-white/10">
                    {hours.map((h) => (
                      <li key={h.day} className="flex items-center justify-between py-3 text-sm">
                        <span className="text-white/80">{h.day}</span>
                        <span className="font-semibold">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="overflow-hidden rounded-2xl border border-hairline dark:border-white/10 shadow-card"
                >
                  <iframe
                    title="PrimeWay Logistics head office location"
                    src="https://www.google.com/maps?q=Truganina+VIC+3029+Australia&output=embed"
                    className="w-full h-[320px] border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </motion.div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Reassurance strip */}
      <section className="bg-offwhite dark:bg-navy-deep py-20">
        <div className="container-px">
          <SectionHeading
            eyebrow="Nationwide"
            title="A logistics partner you can reach"
            intro="From Melbourne to Perth, our team coordinates freight across every state and territory — with real people on the other end of the line."
          />
        </div>
      </section>
    </div>
  )
}
