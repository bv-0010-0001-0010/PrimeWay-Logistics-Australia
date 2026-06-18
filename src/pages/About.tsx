import { Target, Eye, Heart, Award, ShieldCheck, Leaf, Truck } from 'lucide-react'
import SEO from '../components/SEO'
import { Reveal, SectionHeading } from '../components/Section'
import { CTASection } from './Home'

const values = [
  { icon: ShieldCheck, title: 'Safety First', text: 'Every journey is planned around the safety of our people, cargo and community.' },
  { icon: Heart, title: 'Customer Obsessed', text: 'We treat your freight as if it were our own — with care and accountability.' },
  { icon: Leaf, title: 'Sustainability', text: 'Optimised routes and modern engines that reduce emissions across the network.' },
  { icon: Truck, title: 'Reliability', text: 'On-time, every time — the standard our customers plan their business around.' },
]

const timeline = [
  { year: '2025', title: 'The first truck', text: 'PrimeWay begins with a single prime mover and a Melbourne–Sydney run.' },
  { year: '2025', title: 'National network', text: 'Depots open in Brisbane, Perth and Adelaide, unlocking nationwide coverage.' },
  { year: '2025', title: 'Cold chain launch', text: 'Refrigerated fleet introduced for healthcare and food logistics.' },
  { year: '2025', title: 'Smart logistics', text: 'Live tracking and AI route optimisation rolled out across the fleet.' },
  { year: '2026', title: '500+ deliveries', text: 'Serving 500+ clients with a 98% on-time delivery record.' },
]

const awards = [
  'Australian Freight Excellence 2025',
  'Safety Accredited Carrier (NHVAS)',
  'ISO 9001 Quality Certified',
  'Green Fleet Recognition 2024',
]

export default function About() {
  return (
    <div className="pt-[72px]">
      <SEO
        title="About PrimeWay Logistics Australia"
        description="Learn about PrimeWay Logistics Australia — our mission, values, company story and the team delivering trust across Australia since 2025."
        path="/about"
      />

      <PageHeader
        eyebrow="About Us"
        title="Delivering trust across Australia since 2025"
        intro="What started with a single truck is now a nationwide freight network built on safety, reliability and genuine partnership."
      />

      {/* Mission / Vision */}
      <section className="bg-offwhite dark:bg-navy-deep py-20">
        <div className="container-px grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <img
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=70"
              alt="PrimeWay logistics warehouse operations"
              loading="lazy"
              className="rounded-3xl shadow-card w-full h-[420px] object-cover"
            />
          </Reveal>
          <div className="space-y-6">
            {[
              { icon: Target, title: 'Our Mission', text: 'To connect Australian businesses with fast, safe and dependable logistics — removing friction from every supply chain we touch.' },
              { icon: Eye, title: 'Our Vision', text: 'To be the most trusted logistics partner in Australia, setting the benchmark for service, technology and sustainability.' },
            ].map((b) => (
              <Reveal key={b.title}>
                <div className="surface-card p-7">
                  <span className="grid place-items-center w-12 h-12 rounded-xl bg-orange/10 text-orange mb-4">
                    <b.icon size={24} />
                  </span>
                  <h3 className="font-display font-bold text-2xl text-navy dark:text-white">{b.title}</h3>
                  <p className="text-muted dark:text-white/70 mt-3 leading-relaxed">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-sand dark:bg-navy py-20">
        <div className="container-px">
          <SectionHeading eyebrow="Core Values" title="The principles that drive us" />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="surface-card p-7 h-full text-center">
                  <span className="grid place-items-center w-14 h-14 mx-auto rounded-2xl bg-navy text-white mb-4">
                    <v.icon size={26} />
                  </span>
                  <h3 className="font-display font-bold text-lg text-navy dark:text-white">{v.title}</h3>
                  <p className="text-sm text-muted dark:text-white/65 mt-2 leading-relaxed">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-offwhite dark:bg-navy-deep py-20">
        <div className="container-px">
          <SectionHeading eyebrow="Our Story" title="A journey of growth" />
          <div className="mt-14 max-w-3xl mx-auto relative">
            <div className="absolute left-[19px] sm:left-1/2 top-0 bottom-0 w-0.5 bg-hairline dark:bg-white/15 sm:-translate-x-1/2" aria-hidden />
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.05}>
                <div className={`relative flex items-start gap-6 mb-10 sm:w-1/2 ${i % 2 ? 'sm:ml-auto sm:pl-10' : 'sm:pr-10 sm:text-right sm:flex-row-reverse'}`}>
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-orange text-white font-display font-bold text-xs shrink-0 z-10 shadow-glow">
                    {t.year.slice(2)}
                  </span>
                  <div className="surface-card p-5 flex-1">
                    <p className="eyebrow">{t.year}</p>
                    <h3 className="font-display font-bold text-lg text-navy dark:text-white mt-1">{t.title}</h3>
                    <p className="text-sm text-muted dark:text-white/65 mt-1.5 leading-relaxed">{t.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="bg-sand dark:bg-navy py-20">
        <div className="container-px">
          <SectionHeading eyebrow="Recognition" title="Awards & certifications" />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((a, i) => (
              <Reveal key={a} delay={i * 0.06}>
                <div className="surface-card p-6 h-full flex flex-col items-center text-center gap-3">
                  <Award size={32} className="text-orange" />
                  <p className="font-heading font-medium text-navy dark:text-white text-sm">{a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="bg-navy-gradient text-white pt-20 pb-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange/15 blur-3xl rounded-full" aria-hidden />
      <div className="container-px relative text-center max-w-3xl mx-auto">
        <Reveal>
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
            {title}
          </h1>
          <p className="mt-5 text-lg text-white/80 leading-relaxed">{intro}</p>
        </Reveal>
      </div>
    </section>
  )
}
