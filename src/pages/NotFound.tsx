import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Truck, Home, Search } from 'lucide-react'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <div className="pt-[72px] bg-offwhite dark:bg-navy-deep min-h-screen flex items-center">
      <SEO
        title="Page Not Found | PrimeWay Logistics Australia"
        description="The page you’re looking for has been moved or no longer exists. Return to PrimeWay Logistics Australia."
        path="/404"
      />
      <div className="container-px w-full">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ x: -120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-navy-gradient text-white shadow-glow"
          >
            <Truck className="h-9 w-9" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8 font-display font-extrabold text-7xl sm:text-8xl text-navy dark:text-white tracking-tight"
          >
            404
          </motion.h1>

          <p className="mt-4 font-heading font-semibold text-xl text-ink dark:text-white">
            This route went off the map
          </p>
          <p className="mt-3 text-muted dark:text-white/60 leading-relaxed">
            The page you’re looking for may have been moved, renamed, or is out for delivery elsewhere. Let’s get you back on track.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn btn-primary">
              <Home className="h-4 w-4" /> Back to home
            </Link>
            <Link to="/tracking" className="btn btn-outline">
              <Search className="h-4 w-4" /> Track a shipment
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
