import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Truck, Mail, Phone, MapPin, Linkedin, Facebook, Twitter, Send } from 'lucide-react'

const columns = [
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About Us' },
      { to: '/careers', label: 'Careers' },
      { to: '/industries', label: 'Industries' },
    ],
  },
  {
    title: 'Services',
    links: [
      { to: '/services', label: 'Interstate Freight' },
      { to: '/services', label: 'Warehousing' },
      { to: '/services', label: 'Express Freight' },
      { to: '/tracking', label: 'Track Shipment' },
    ],
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 4000)
  }

  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="container-px py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block mb-5">
  <img
    src="/logo.png"
    alt="PrimeWay Logistics Australia"
    className="h-12 w-auto"
  />
</Link>
            <p className="text-sm leading-relaxed max-w-xs text-white/70">
              Delivering trust across Australia with reliable freight, transport, warehousing and
              supply chain solutions.
            </p>
            <div className="flex gap-3 mt-6">
              {[Linkedin, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid place-items-center w-10 h-10 rounded-full bg-white/10 hover:bg-orange transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l, i) => (
                  <li key={i}>
                    <Link to={l.to} className="hover:text-orange transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-4">
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Newsletter
            </h3>
            <p className="text-sm text-white/70 mb-4">
              Freight insights and service updates, straight to your inbox.
            </p>
            <form onSubmit={subscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email address"
                className="flex-1 rounded-full bg-white/10 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-orange outline-none"
              />
              <button type="submit" className="btn-primary !px-4 !py-2.5" aria-label="Subscribe">
                <Send size={16} />
              </button>
            </form>
            {subscribed && (
              <p className="text-orange text-sm mt-3">Thanks — you're subscribed.</p>
            )}

            <ul className="mt-7 space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-orange" /> 1300 776 339
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-orange" /> info@primewayaustralia.com.au
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-orange mt-0.5" /> 120 Logistics Drive, Truganina,
                Melbourne VIC 3029
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>© {new Date().getFullYear()} PrimeWay Logistics Australia. All rights reserved.</p>
          <p>ABN 12 345 678 901 · Privacy · Terms</p>
        </div>
      </div>
    </footer>
  )
}
