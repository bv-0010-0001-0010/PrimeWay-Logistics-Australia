import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator, DollarSign } from 'lucide-react'

const priorities = [
  { id: 'standard', label: 'Standard', mult: 1 },
  { id: 'express', label: 'Express', mult: 1.45 },
  { id: 'sameday', label: 'Same Day', mult: 1.9 },
]

const vehicles = [
  { id: 'van', label: 'Distribution Van', rate: 1.1 },
  { id: 'rigid', label: 'Rigid Truck', rate: 1.6 },
  { id: 'semi', label: 'Semi Trailer', rate: 2.3 },
  { id: 'reefer', label: 'Refrigerated', rate: 2.9 },
]

export default function FreightCalculator() {
  const [distance, setDistance] = useState(450)
  const [weight, setWeight] = useState(800)
  const [priority, setPriority] = useState('standard')
  const [vehicle, setVehicle] = useState('rigid')

  const estimate = useMemo(() => {
    const base = 60
    const distanceCost = distance * 0.95
    const weightCost = weight * 0.18
    const v = vehicles.find((x) => x.id === vehicle)!
    const p = priorities.find((x) => x.id === priority)!
    const subtotal = (base + distanceCost + weightCost) * v.rate
    const total = subtotal * p.mult
    return Math.round(total)
  }, [distance, weight, priority, vehicle])

  return (
    <div className="grid lg:grid-cols-5 gap-8 items-stretch">
      <div className="lg:col-span-3 surface-card p-7 sm:p-9">
        <div className="flex items-center gap-3 mb-7">
          <span className="grid place-items-center w-11 h-11 rounded-xl bg-navy text-white">
            <Calculator size={22} />
          </span>
          <h3 className="font-display font-extrabold text-2xl text-navy dark:text-white">
            Freight Calculator
          </h3>
        </div>

        <div className="space-y-7">
          <div>
            <label className="flex justify-between font-heading text-sm font-medium text-ink dark:text-white mb-2">
              <span>Distance</span>
              <span className="text-orange font-semibold">{distance} km</span>
            </label>
            <input
              type="range" min={10} max={4000} step={10} value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full accent-orange"
              aria-label="Distance in kilometres"
            />
          </div>

          <div>
            <label className="flex justify-between font-heading text-sm font-medium text-ink dark:text-white mb-2">
              <span>Weight</span>
              <span className="text-orange font-semibold">{weight.toLocaleString()} kg</span>
            </label>
            <input
              type="range" min={10} max={20000} step={10} value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full accent-orange"
              aria-label="Weight in kilograms"
            />
          </div>

          <div>
            <p className="font-heading text-sm font-medium text-ink dark:text-white mb-2">Priority</p>
            <div className="grid grid-cols-3 gap-2">
              {priorities.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPriority(p.id)}
                  className={`rounded-xl py-2.5 text-sm font-heading font-medium transition-colors border ${
                    priority === p.id
                      ? 'bg-navy text-white border-navy'
                      : 'border-hairline dark:border-white/15 text-muted dark:text-white/70 hover:border-orange'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-heading text-sm font-medium text-ink dark:text-white mb-2">Vehicle Type</p>
            <div className="grid grid-cols-2 gap-2">
              {vehicles.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setVehicle(v.id)}
                  className={`rounded-xl py-2.5 text-sm font-heading font-medium transition-colors border ${
                    vehicle === v.id
                      ? 'bg-navy text-white border-navy'
                      : 'border-hairline dark:border-white/15 text-muted dark:text-white/70 hover:border-orange'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 rounded-2xl bg-navy-gradient text-white p-8 flex flex-col justify-center relative overflow-hidden">
        <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-orange/20 blur-2xl" aria-hidden />
        <p className="eyebrow !text-orange mb-2">Estimated Cost</p>
        <div className="flex items-end gap-1">
          <DollarSign size={32} className="text-orange mb-2" />
          <motion.span
            key={estimate}
            initial={{ opacity: 0.4, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-5xl sm:text-6xl"
          >
            {estimate.toLocaleString()}
          </motion.span>
        </div>
        <p className="text-white/70 text-sm mt-3 leading-relaxed">
          Indicative pricing in AUD, GST exclusive. Submit a quote request for a confirmed rate
          tailored to your freight profile.
        </p>
      </div>
    </div>
  )
}
