import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Briefcase, ArrowRight, CheckCircle2, Send, X } from 'lucide-react'
import SEO from '../components/SEO'
import { Reveal, SectionHeading } from '../components/Section'
import { PageHeader } from './About'
import { jobs } from '../data/content'
import { loadFromStorage, saveToStorage } from '../hooks/useUtils'

export default function Careers() {
  const [selected, setSelected] = useState<string>('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '', message: '' })
  const [toast, setToast] = useState(false)

  const apply = (role: string) => {
    setSelected(role)
    setForm((f) => ({ ...f, role }))
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const existing = loadFromStorage<object[]>('pw-applications', [])
    saveToStorage('pw-applications', [...existing, { ...form, submittedAt: new Date().toISOString() }])
    setToast(true)
    setForm({ name: '', email: '', phone: '', role: '', message: '' })
    setSelected('')
    setTimeout(() => setToast(false), 4500)
  }

  const field =
    'w-full rounded-xl border border-hairline dark:border-white/15 bg-offwhite dark:bg-navy-deep px-4 py-3 text-sm text-ink dark:text-white placeholder:text-muted/70 focus:border-orange outline-none'

  return (
    <div className="pt-[72px]">
      <SEO
        title="Careers at PrimeWay Logistics Australia"
        description="Join PrimeWay Logistics Australia. Explore driver, operations, warehouse and logistics coordinator roles and apply online today."
        path="/careers"
      />

      <PageHeader
        eyebrow="Careers"
        title="Drive your career forward with PrimeWay"
        intro="Join a growing national logistics team that values safety, people and reliability."
      />

      <section className="bg-offwhite dark:bg-navy-deep py-24">
        <div className="container-px">
          <SectionHeading eyebrow="Open Roles" title="Current opportunities" align="left" />
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {jobs.map((j, i) => (
              <Reveal key={j.title} delay={(i % 2) * 0.05}>
                <div className="surface-card p-7 h-full flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-heading">
                    <span className="text-orange font-semibold bg-orange/10 px-2.5 py-1 rounded-full">{j.department}</span>
                    <span className="text-muted dark:text-white/60 flex items-center gap-1"><Briefcase size={13} /> {j.type}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-navy dark:text-white mt-4">{j.title}</h3>
                  <p className="text-sm text-muted dark:text-white/65 mt-2 leading-relaxed flex-1">{j.summary}</p>
                  <div className="flex items-center justify-between mt-5">
                    <span className="text-sm text-muted dark:text-white/60 flex items-center gap-1.5"><MapPin size={15} className="text-orange" /> {j.location}</span>
                    <button onClick={() => apply(j.title)} className="font-heading text-sm font-semibold text-orange inline-flex items-center gap-1.5 hover:gap-2.5 transition-all">
                      Apply <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="bg-sand dark:bg-navy py-24">
        <div className="container-px max-w-2xl">
          <SectionHeading eyebrow="Application" title="Apply to join the team" />
          <Reveal className="mt-10">
            <form onSubmit={submit} className="surface-card p-7 sm:p-9 grid gap-4">
              <input className={field} placeholder="Full name *" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <div className="grid sm:grid-cols-2 gap-4">
                <input className={field} type="email" placeholder="Email *" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <input className={field} placeholder="Phone *" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <select className={field} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required aria-label="Role">
                <option value="">Select a role *</option>
                {jobs.map((j) => <option key={j.title} value={j.title}>{j.title}</option>)}
              </select>
              <textarea className={`${field} min-h-[120px] resize-y`} placeholder="Tell us about yourself…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              <button type="submit" className="btn-primary w-full">Submit application <Send size={16} /></button>
              {selected && <p className="text-sm text-muted dark:text-white/60 text-center">Applying for: <span className="text-orange font-semibold">{selected}</span></p>}
            </form>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[70] flex items-center gap-3 bg-navy text-white px-5 py-4 rounded-2xl shadow-cardhover max-w-[calc(100vw-2rem)]"
          >
            <CheckCircle2 className="text-orange shrink-0" size={22} />
            <p className="text-sm font-heading">Application submitted — we'll be in touch soon!</p>
            <button onClick={() => setToast(false)} aria-label="Dismiss"><X size={18} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
