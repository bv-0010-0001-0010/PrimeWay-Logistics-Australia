import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, Truck, CalendarClock, User, PackageSearch, CheckCircle2, Circle } from 'lucide-react'
import SEO from '../components/SEO'
import { PageHeader } from './About'
import { shipments, sampleTrackingIds, type Shipment } from '../data/shipments'

const statusColor: Record<string, string> = {
  'In Transit': 'bg-blue-500',
  'Out for Delivery': 'bg-orange',
  Delivered: 'bg-green-500',
  'At Depot': 'bg-amber-500',
  Processing: 'bg-slate-400',
}

export default function Tracking() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<Shipment | null>(null)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  const track = (id?: string) => {
    const code = (id ?? query).trim().toUpperCase()
    setSearched(true)
    if (!code) {
      setError('Please enter a tracking ID.')
      setResult(null)
      return
    }
    const found = shipments[code]
    if (found) {
      setResult(found)
      setError('')
      if (id) setQuery(code)
    } else {
      setResult(null)
      setError(`No shipment found for "${code}". Try a sample ID below.`)
    }
  }

  return (
    <div className="pt-[72px]">
      <SEO
        title="Track Shipment | PrimeWay Logistics"
        description="Track your PrimeWay shipment in real time. Enter your tracking ID to view live status, current location, driver and estimated delivery."
        path="/tracking"
      />

      <PageHeader
        eyebrow="Tracking"
        title="Track your shipment"
        intro="Enter your PrimeWay tracking ID for live status, location and estimated delivery."
      />

      <section className="bg-offwhite dark:bg-navy-deep py-20 min-h-[60vh]">
        <div className="container-px max-w-3xl">
          <div className="surface-card p-3 flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-3 px-4">
              <Search className="text-muted shrink-0" size={20} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && track()}
                placeholder="Enter tracking ID (e.g. PW1001)"
                aria-label="Tracking ID"
                className="w-full bg-transparent py-3.5 outline-none text-ink dark:text-white placeholder:text-muted/70"
              />
            </div>
            <button onClick={() => track()} className="btn-primary sm:w-auto">
              Track <PackageSearch size={17} />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="text-sm text-muted dark:text-white/60">Try:</span>
            {sampleTrackingIds.map((id) => (
              <button
                key={id}
                onClick={() => track(id)}
                className="text-sm font-heading font-medium px-3 py-1.5 rounded-full border border-hairline dark:border-white/15 text-navy dark:text-white hover:bg-navy hover:text-white transition-colors"
              >
                {id}
              </button>
            ))}
          </div>

          {error && (
            <div className="mt-6 surface-card p-6 text-center">
              <p className="text-muted dark:text-white/70">{error}</p>
            </div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 surface-card p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-hairline dark:border-white/10">
                <div>
                  <p className="eyebrow">Tracking ID</p>
                  <p className="font-display font-extrabold text-2xl text-navy dark:text-white">{result.id}</p>
                </div>
                <span className={`inline-flex items-center gap-2 text-white text-sm font-heading font-semibold px-4 py-2 rounded-full ${statusColor[result.status]}`}>
                  <span className="w-2 h-2 rounded-full bg-white/90 animate-pulse" />
                  {result.status}
                </span>
              </div>

              {/* Progress */}
              <div className="py-6">
                <div className="flex justify-between text-sm font-heading mb-2">
                  <span className="text-muted dark:text-white/60">{result.origin}</span>
                  <span className="text-muted dark:text-white/60">{result.destination}</span>
                </div>
                <div className="relative h-3 rounded-full bg-hairline dark:bg-white/10 overflow-hidden">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-orange-gradient rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${result.progress}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
                <p className="text-right text-xs text-orange font-semibold mt-1.5">{result.progress}% complete</p>
              </div>

              {/* Detail grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: MapPin, label: 'Current Location', value: result.currentLocation },
                  { icon: CalendarClock, label: 'Estimated Delivery', value: result.estimatedDelivery },
                  { icon: User, label: 'Driver Assigned', value: result.driver },
                  { icon: Truck, label: 'Vehicle', value: result.vehicle },
                ].map((d) => (
                  <div key={d.label} className="flex items-center gap-3 rounded-xl bg-offwhite dark:bg-navy-deep border border-hairline dark:border-white/10 p-4">
                    <span className="grid place-items-center w-10 h-10 rounded-lg bg-orange/10 text-orange shrink-0">
                      <d.icon size={20} />
                    </span>
                    <div>
                      <p className="text-xs text-muted dark:text-white/60">{d.label}</p>
                      <p className="font-heading font-semibold text-navy dark:text-white text-sm">{d.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Timeline */}
              <div className="mt-7">
                <p className="eyebrow mb-4">Shipment Journey</p>
                <ol className="relative border-l-2 border-hairline dark:border-white/10 ml-3 space-y-5">
                  {result.timeline.map((ev, i) => (
                    <li key={i} className="ml-6">
                      <span className="absolute -left-[11px] grid place-items-center">
                        {ev.done ? (
                          <CheckCircle2 size={20} className="text-orange bg-cardwhite dark:bg-[#0e2a5e] rounded-full" />
                        ) : (
                          <Circle size={20} className="text-muted bg-cardwhite dark:bg-[#0e2a5e] rounded-full" />
                        )}
                      </span>
                      <p className={`font-heading font-semibold text-sm ${ev.done ? 'text-navy dark:text-white' : 'text-muted'}`}>
                        {ev.label}
                      </p>
                      <p className="text-xs text-muted dark:text-white/55">{ev.location} · {ev.time}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          )}

          {!result && !error && !searched && (
            <div className="mt-8 surface-card p-10 text-center">
              <PackageSearch size={40} className="text-orange mx-auto mb-4" />
              <p className="font-heading font-semibold text-navy dark:text-white">Enter a tracking ID to begin</p>
              <p className="text-sm text-muted dark:text-white/60 mt-1">Live status, location and delivery estimate at your fingertips.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
