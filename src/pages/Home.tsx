import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, Sparkles, Route, TrendingUp, Fuel, Clock,
  LayoutDashboard, Package, Activity, BarChart3, Star,
} from 'lucide-react'
import SEO from '../components/SEO'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import FreightCalculator from '../components/FreightCalculator'
import Testimonials from '../components/Testimonials'
import { Reveal, SectionHeading } from '../components/Section'
import { FaqAccordion, PartnersMarquee } from '../components/Shared'
import { services, whyChooseUs, fleet, caseStudies, blogPosts } from '../data/content'

export default function Home() {
  return (
    <>
      <SEO
        title="PrimeWay Logistics Australia | Trusted Logistics Across Australia"
        description="PrimeWay Logistics Australia delivers reliable interstate freight, road transport, warehousing and supply chain solutions nationwide. Get a free quote today."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'PrimeWay Logistics Australia',
          url: 'https://www.primewaylogistics.com.au/',
        }}
      />

      <Hero />
      <Stats />

      {/* Services preview */}
      <section className="bg-offwhite dark:bg-navy-deep py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="What We Do"
            title="End-to-end logistics, engineered for reliability"
            intro="From a single express parcel to nationwide supply chain design, PrimeWay moves your freight with precision."
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="group surface-card p-7 h-full hover:shadow-cardhover hover:-translate-y-1.5 transition-all duration-300">
                  <span className="grid place-items-center w-14 h-14 rounded-xl bg-navy text-white group-hover:bg-orange transition-colors">
                    <s.icon size={26} />
                  </span>
                  <h3 className="font-display font-bold text-xl text-navy dark:text-white mt-5">{s.title}</h3>
                  <p className="text-muted dark:text-white/70 mt-2.5 leading-relaxed text-[0.95rem]">{s.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-orange opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight size={15} />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="btn-navy">View all services <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-sand dark:bg-navy py-24">
        <div className="container-px grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Why PrimeWay"
              title="The logistics partner businesses trust"
              align="left"
              intro="Decades of combined freight experience, a modern fleet and a relentless focus on getting your cargo there safely and on time."
            />
            <Link to="/about" className="btn-primary mt-7">About our story <ArrowRight size={17} /></Link>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
            {whyChooseUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.04}>
                <div className="flex gap-4 surface-card p-5 h-full">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-orange/10 text-orange shrink-0">
                    <w.icon size={22} />
                  </span>
                  <div>
                    <h3 className="font-heading font-semibold text-navy dark:text-white">{w.title}</h3>
                    <p className="text-sm text-muted dark:text-white/65 mt-1 leading-relaxed">{w.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI Route Optimization */}
      <AIRouteSection />

      {/* Fleet preview */}
      <section className="bg-offwhite dark:bg-navy-deep py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="Our Fleet"
            title="A modern fleet built for every load"
            intro="GPS-tracked, safety-accredited and maintained to the highest standard."
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fleet.slice(0, 3).map((f, i) => (
              <Reveal key={f.name} delay={i * 0.06}>
                <div className="group surface-card overflow-hidden h-full hover:shadow-cardhover transition-all duration-300">
                  <div className="overflow-hidden h-52">
                    <img src={f.image} alt={f.name} loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display font-bold text-lg text-navy dark:text-white">{f.name}</h3>
                      <span className="text-xs font-heading font-semibold text-orange bg-orange/10 px-2.5 py-1 rounded-full">{f.capacity}</span>
                    </div>
                    <p className="text-sm text-muted dark:text-white/65 mt-2 leading-relaxed">{f.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/fleet" className="btn-navy">Explore the fleet <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      {/* Freight calculator */}
      <section className="bg-sand dark:bg-navy py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="Instant Pricing"
            title="Estimate your freight cost in seconds"
            intro="Adjust the details below for an indicative price, then request a confirmed quote."
          />
          <div className="mt-12">
            <FreightCalculator />
          </div>
        </div>
      </section>


      {/* Testimonials */}
      <section className="bg-sand dark:bg-navy py-24">
        <div className="container-px">
          <SectionHeading eyebrow="Client Stories" title="Trusted by businesses across Australia" />
          <div className="mt-12"><Testimonials /></div>
        </div>
      </section>

      {/* Case studies */}
      <section className="bg-offwhite dark:bg-navy-deep py-24">
        <div className="container-px">
          <SectionHeading eyebrow="Case Studies" title="Measurable results, real outcomes" align="left" />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {caseStudies.map((c, i) => (
              <Reveal key={c.client} delay={i * 0.06}>
                <div className="surface-card p-7 h-full">
                  <span className="eyebrow">{c.industry}</span>
                  <p className="font-display font-extrabold text-4xl text-orange mt-3">{c.result}</p>
                  <h3 className="font-heading font-semibold text-navy dark:text-white mt-3">{c.client}</h3>
                  <p className="text-sm text-muted dark:text-white/65 mt-2 leading-relaxed">{c.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-sand dark:bg-navy py-24">
        <div className="container-px">
          <SectionHeading eyebrow="FAQ" title="Answers to common questions" />
          <div className="mt-12"><FaqAccordion /></div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="bg-offwhite dark:bg-navy-deep py-24">
        <div className="container-px">
          <SectionHeading eyebrow="Insights" title="From the PrimeWay blog" align="left" />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {blogPosts.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06}>
                <article className="group surface-card overflow-hidden h-full hover:shadow-cardhover transition-all">
                  <div className="h-44 overflow-hidden">
                    <img src={b.image} alt={b.title} loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs font-heading text-muted dark:text-white/60">
                      <span className="text-orange font-semibold">{b.category}</span> · {b.date}
                    </div>
                    <h3 className="font-display font-bold text-lg text-navy dark:text-white mt-2 leading-snug">{b.title}</h3>
                    <p className="text-sm text-muted dark:text-white/65 mt-2 leading-relaxed">{b.excerpt}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="bg-sand dark:bg-navy py-16">
        <div className="container-px">
          <p className="text-center eyebrow mb-8">Trusted by leading Australian brands</p>
          <PartnersMarquee />
        </div>
      </section>

      <CTASection />
    </>
  )
}

const routeCards = [
  { from: 'Melbourne', to: 'Sydney', metric: '-2.4 hrs', label: 'Faster transit', icon: Clock },
  { from: 'Brisbane', to: 'Cairns', metric: '-18% fuel', label: 'Lower emissions', icon: Fuel },
  { from: 'Perth', to: 'Adelaide', metric: '+12% utilisation', label: 'Load efficiency', icon: TrendingUp },
]

function AIRouteSection() {
  return (
    <section className="bg-navy-deep text-white py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange/10 blur-3xl rounded-full" aria-hidden />
      <div className="container-px relative">
        <div className="flex items-center gap-2 justify-center mb-4">
          <Sparkles className="text-orange" size={18} />
          <span className="eyebrow">AI Route Optimisation</span>
        </div>
        <Reveal className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight">
            Smarter routes, powered by data
          </h2>
          <p className="mt-4 text-white/75 text-lg">
            Our planning engine analyses traffic, fuel, load weight and delivery windows to optimise
            every journey — cutting cost and carbon without compromising on time.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {routeCards.map((r, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-7 backdrop-blur-sm hover:border-orange/40 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-heading font-semibold">
                    {r.from} <Route size={16} className="text-orange" /> {r.to}
                  </div>
                  <r.icon size={20} className="text-orange" />
                </div>
                <p className="font-display font-extrabold text-3xl text-orange mt-5">{r.metric}</p>
                <p className="text-sm text-white/60 mt-1">{r.label}</p>
                <div className="mt-5 h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full bg-orange-gradient"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${60 + i * 12}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const portalCards = [
  { icon: Package, label: 'Active Shipments', value: '18', trend: '+3 today' },
  { icon: Activity, label: 'In Transit', value: '11', trend: 'On schedule' },
  { icon: BarChart3, label: 'On-Time Rate', value: '99.2%', trend: 'Last 30 days' },
  { icon: Star, label: 'Service Score', value: '4.9', trend: '620 reviews' },
]

function ClientPortalSection() {
  return (
    <section className="bg-offwhite dark:bg-navy-deep py-24">
      <div className="container-px grid lg:grid-cols-2 gap-12 items-center">

        <Reveal>
          <div className="surface-card p-6 sm:p-7">
            <div className="flex items-center gap-2 mb-5">
              <LayoutDashboard size={18} className="text-orange" />
              <span className="font-heading font-semibold text-navy dark:text-white">Overview</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {portalCards.map((c) => (
                <div key={c.label} className="rounded-xl bg-offwhite dark:bg-navy-deep border border-hairline dark:border-white/10 p-4">
                  <c.icon size={20} className="text-orange" />
                  <p className="font-display font-extrabold text-2xl text-navy dark:text-white mt-3">{c.value}</p>
                  <p className="text-xs text-muted dark:text-white/60">{c.label}</p>
                  <p className="text-xs text-orange mt-1">{c.trend}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-navy-gradient text-white p-5">
              <p className="text-xs text-white/70 mb-2">Network throughput · this week</p>
              <div className="flex items-end gap-1.5 h-16">
                {[40, 65, 50, 80, 72, 95, 60].map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t bg-orange/80"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.06 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function CTASection() {
  return (
    <section className="bg-navy-gradient text-white py-20 relative overflow-hidden">
      <div className="absolute -bottom-24 -left-20 w-96 h-96 bg-orange/20 blur-3xl rounded-full" aria-hidden />
      <div className="container-px relative text-center max-w-2xl mx-auto">
        <Reveal>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Ready to move your freight with confidence?
          </h2>
          <p className="mt-5 text-white/80 text-lg">
            Get a tailored quote from our team and discover why businesses across Australia trust
            PrimeWay.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-primary">Get Free Quote <ArrowRight size={18} /></Link>
            <Link to="/tracking" className="btn-outline">Track a Shipment</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
