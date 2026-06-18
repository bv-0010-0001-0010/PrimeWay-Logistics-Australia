import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, X, Send } from 'lucide-react'
import { loadFromStorage, saveToStorage } from '../hooks/useUtils'

interface QuoteData {
  name: string
  company: string
  phone: string
  email: string
  pickup: string
  delivery: string
  cargo: string
  weight: string
  message: string
}

const empty: QuoteData = {
  name: '', company: '', phone: '', email: '', pickup: '',
  delivery: '', cargo: '', weight: '', message: '',
}

const cargoTypes = ['General Freight', 'Palletised', 'Refrigerated', 'Oversized / Machinery', 'Hazardous', 'Ecommerce Parcels']

export default function QuoteForm() {
  const [data, setData] = useState<QuoteData>(empty)
  const [done, setDone] = useState(false)

  const update = (k: keyof QuoteData, v: string) => setData((d) => ({ ...d, [k]: v }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const existing = loadFromStorage<QuoteData[]>('pw-quotes', [])
    saveToStorage('pw-quotes', [...existing, { ...data, submittedAt: new Date().toISOString() } as QuoteData])
    setDone(true)
    setData(empty)
  }

  const field =
    'w-full rounded-xl border border-hairline dark:border-white/15 bg-offwhite dark:bg-navy-deep px-4 py-3 text-sm text-ink dark:text-white placeholder:text-muted/70 focus:border-orange outline-none transition-colors'

  return (
    <>
      <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
        <input className={field} placeholder="Full name *" required value={data.name} onChange={(e) => update('name', e.target.value)} />
        <input className={field} placeholder="Company" value={data.company} onChange={(e) => update('company', e.target.value)} />
        <input className={field} placeholder="Phone *" required value={data.phone} onChange={(e) => update('phone', e.target.value)} />
        <input className={field} type="email" placeholder="Email *" required value={data.email} onChange={(e) => update('email', e.target.value)} />
        <input className={field} placeholder="Pickup location *" required value={data.pickup} onChange={(e) => update('pickup', e.target.value)} />
        <input className={field} placeholder="Delivery location *" required value={data.delivery} onChange={(e) => update('delivery', e.target.value)} />
        <select className={field} value={data.cargo} onChange={(e) => update('cargo', e.target.value)} required aria-label="Cargo type">
          <option value="">Cargo type *</option>
          {cargoTypes.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input className={field} placeholder="Weight (kg)" value={data.weight} onChange={(e) => update('weight', e.target.value)} />
        <textarea className={`${field} sm:col-span-2 min-h-[110px] resize-y`} placeholder="Tell us about your freight…" value={data.message} onChange={(e) => update('message', e.target.value)} />
        <button type="submit" className="btn-primary sm:col-span-2 w-full">
          Request Quote <Send size={16} />
        </button>
      </form>

      <AnimatePresence>
        {done && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-navy-deep/70 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setDone(false)}
          >
            <motion.div
              className="relative bg-cardwhite dark:bg-[#0e2a5e] rounded-3xl p-9 max-w-md w-full text-center shadow-cardhover"
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setDone(false)} className="absolute top-4 right-4 text-muted hover:text-ink dark:hover:text-white" aria-label="Close">
                <X size={22} />
              </button>
              <motion.div
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: 'spring' }}
                className="grid place-items-center w-16 h-16 mx-auto mb-5 rounded-full bg-orange/10 text-orange"
              >
                <CheckCircle2 size={36} />
              </motion.div>
              <h3 className="font-display font-extrabold text-2xl text-navy dark:text-white">Quote request received</h3>
              <p className="text-muted dark:text-white/70 mt-3 leading-relaxed">
                Thanks for choosing PrimeWay. Our freight team will be in touch within one business
                hour with a tailored quote.
              </p>
              <button onClick={() => setDone(false)} className="btn-navy mt-7 w-full">Done</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
