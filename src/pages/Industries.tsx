import SEO from '../components/SEO'
import { Reveal, SectionHeading } from '../components/Section'
import { PageHeader } from './About'
import { CTASection } from './Home'
import { industries } from '../data/content'

export default function Industries() {
  return (
    <div className="pt-[72px]">
      <SEO
        title="Industries We Serve | PrimeWay Logistics"
        description="PrimeWay Logistics serves retail, manufacturing, healthcare, construction, agriculture, mining, ecommerce and logistics partners across Australia."
        path="/industries"
      />

      <PageHeader
        eyebrow="Industries"
        title="Logistics expertise across every sector"
        intro="We tailor freight, warehousing and supply chain solutions to the unique demands of your industry."
      />

      <section className="bg-offwhite dark:bg-navy-deep py-24">
        <div className="container-px">
          <SectionHeading eyebrow="Sectors" title="Built for your industry" />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, i) => (
              <Reveal key={ind.title} delay={(i % 4) * 0.05}>
                <div className="group surface-card p-7 h-full hover:shadow-cardhover hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-orange/5 group-hover:bg-orange/15 transition-colors" aria-hidden />
                  <span className="relative grid place-items-center w-14 h-14 rounded-xl bg-navy text-white group-hover:bg-orange transition-colors">
                    <ind.icon size={26} />
                  </span>
                  <h3 className="relative font-display font-bold text-xl text-navy dark:text-white mt-5">{ind.title}</h3>
                  <p className="relative text-muted dark:text-white/70 mt-2.5 leading-relaxed text-[0.95rem]">{ind.text}</p>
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
