import { Truck, Users, Clock, MapPin } from 'lucide-react'
import { useCountUp } from '../hooks/useUtils'

interface Stat {
  icon: typeof Truck
  end: number
  suffix: string
  label: string
  isText?: string
}

const stats: Stat[] = [
  { icon: Truck, end: 500, suffix: '+', label: 'Deliveries Completed' },
  { icon: Users, end: 50, suffix: '+', label: 'Clients Served' },
  { icon: Clock, end: 98, suffix: '%', label: 'On-Time Delivery' },
  { icon: MapPin, end: 0, suffix: '', label: 'Australia-Wide Coverage', isText: 'AU' },
]

function StatCard({ stat }: { stat: Stat }) {
  const { ref, value } = useCountUp(stat.end)
  return (
    <div className="text-center px-4">
      <div className="grid place-items-center w-14 h-14 mx-auto mb-4 rounded-2xl bg-orange/10 text-orange">
        <stat.icon size={26} />
      </div>
      <p className="font-display font-extrabold text-4xl sm:text-5xl text-white">
        {stat.isText ? (
          <span>{stat.isText}</span>
        ) : (
          <span ref={ref}>
            {value.toLocaleString()}
            {stat.suffix}
          </span>
        )}
      </p>
      <p className="mt-2 font-heading text-sm text-white/70">{stat.label}</p>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="bg-navy-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-orange blur-3xl" />
      </div>
      <div className="container-px relative py-16 grid grid-cols-2 lg:grid-cols-4 gap-y-10">
        {stats.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>
    </section>
  )
}
