import SEO from '../components/SEO'
import { Reveal, SectionHeading } from '../components/Section'
import { PageHeader } from './About'
import { CTASection } from './Home'
import { fleet } from '../data/content'
import { Gauge, ShieldCheck, MapPin, Wrench } from 'lucide-react'

const specs = [
  { icon: Gauge, label: 'Avg. fleet age', value: '< 3 years' },
  { icon: MapPin, label: 'GPS tracked', value: '100%' },
  { icon: ShieldCheck, label: 'Safety accredited', value: 'NHVAS' },
  { icon: Wrench, label: 'Maintenance', value: 'Scheduled' },
]

export default function Fleet() {
  return (
    <div className="pt-[72px]">
      <SEO
        title="Modern Fleet | PrimeWay Logistics"
        description="Discover PrimeWay's modern logistics fleet — prime movers, semi trailers, flatbeds, distribution trucks and refrigerated vehicles, all GPS-tracked and safety accredited."
        path="/fleet"
      />

      <PageHeader
        eyebrow="Our Fleet"
        title="A modern fleet for every kind of freight"
        intro="GPS-tracked, safety-accredited and meticulously maintained — the right vehicle for every load, route and temperature."
      />

      <section className="bg-offwhite dark:bg-navy-deep py-16">
        <div className="container-px grid grid-cols-2 lg:grid-cols-4 gap-6">
          {specs.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <div className="surface-card p-6 text-center">
                <s.icon size={28} className="text-orange mx-auto" />
                <p className="font-display font-extrabold text-2xl text-navy dark:text-white mt-3">{s.value}</p>
                <p className="text-xs text-muted dark:text-white/60 mt-1">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-offwhite dark:bg-navy-deep pb-24">
        <div className="container-px space-y-8">
          {fleet.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.04}>
              <div className={`group grid lg:grid-cols-2 gap-0 surface-card overflow-hidden ${i % 2 ? 'lg:[direction:rtl]' : ''}`}>
                <div className="overflow-hidden h-64 lg:h-auto min-h-[300px] [direction:ltr]">
                  <img src={f.image} alt={f.name} loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8 sm:p-10 flex flex-col justify-center [direction:ltr]">
                  <span className="text-xs font-heading font-semibold text-orange bg-orange/10 px-3 py-1 rounded-full w-fit">
                    {f.capacity}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-navy dark:text-white mt-4">{f.name}</h3>
                  <p className="text-muted dark:text-white/70 mt-3 leading-relaxed">{f.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  )
}
