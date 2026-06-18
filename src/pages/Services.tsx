import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import FreightCalculator from '../components/FreightCalculator'
import { Reveal, SectionHeading } from '../components/Section'
import { FaqAccordion } from '../components/Shared'
import { PageHeader } from './About'
import { CTASection } from './Home'
import { services } from '../data/content'

export default function Services() {
  return (
    <div className="pt-[72px]">
      <SEO
        title="Freight & Logistics Services Australia"
        description="Explore PrimeWay's logistics services: interstate freight, road transport, express freight, warehousing, distribution, FTL, LTL and temperature-controlled transport."
        path="/services"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'Freight and Logistics',
          provider: { '@type': 'Organization', name: 'PrimeWay Logistics Australia' },
          areaServed: 'AU',
        }}
      />

      <PageHeader
        eyebrow="Services"
        title="Logistics solutions for every freight need"
        intro="Whatever you move, however far, PrimeWay has a service built to deliver it safely and on time."
      />

      <section className="bg-offwhite dark:bg-navy-deep py-24">
        <div className="container-px">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.05}>
                <div className="group surface-card p-7 h-full hover:shadow-cardhover hover:-translate-y-1.5 transition-all duration-300 border-t-4 border-t-transparent hover:border-t-orange">
                  <span className="grid place-items-center w-14 h-14 rounded-xl bg-navy text-white group-hover:bg-orange transition-colors">
                    <s.icon size={26} />
                  </span>
                  <h3 className="font-display font-bold text-xl text-navy dark:text-white mt-5">{s.title}</h3>
                  <p className="text-muted dark:text-white/70 mt-2.5 leading-relaxed text-[0.95rem]">{s.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="btn-primary">Request a quote <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="bg-sand dark:bg-navy py-24">
        <div className="container-px">
          <SectionHeading eyebrow="Instant Pricing" title="Estimate your freight cost" />
          <div className="mt-12"><FreightCalculator /></div>
        </div>
      </section>

      <section className="bg-offwhite dark:bg-navy-deep py-24">
        <div className="container-px">
          <SectionHeading eyebrow="FAQ" title="Service questions, answered" />
          <div className="mt-12"><FaqAccordion /></div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
