import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, PackageSearch, Truck } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image + overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1920&q=70"
          alt="PrimeWay semi truck on an Australian highway at sunrise"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-transparent to-transparent" />
      </div>

      <div className="container-px relative z-10 pt-24 pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 mb-6 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-orange animate-pulse" />
            <span className="font-heading text-xs uppercase tracking-[0.2em] text-white/90">
              Australia-Wide Freight Network
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold text-white text-4xl sm:text-6xl lg:text-7xl leading-[1.02] text-balance"
          >
            Delivering Trust <br />
            <span className="text-orange">Across Australia</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-white/85 leading-relaxed max-w-2xl"
          >
            Reliable freight transport, warehousing and logistics solutions connecting businesses
            nationwide with speed, safety and efficiency.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link to="/contact" className="btn-primary">
              Get Free Quote <ArrowRight size={18} />
            </Link>
            <Link to="/tracking" className="btn-outline">
              <PackageSearch size={18} /> Track Shipment
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Animated truck cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="hidden md:block absolute bottom-10 right-10 z-10"
      >
        <motion.div
          animate={{ x: [0, 16, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center gap-3 rounded-2xl glass-dark px-5 py-4 border border-white/10"
        >
          <Truck className="text-orange" size={30} />
          <div className="text-white">
            <p className="font-display font-bold text-2xl leading-none">98%</p>
            <p className="text-xs text-white/70">On-time delivery</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
