import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { ArrowUp, Truck } from 'lucide-react'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 origin-left bg-orange-gradient z-[60]"
      aria-hidden="true"
    />
  )
}

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 z-40 grid place-items-center w-12 h-12 rounded-full bg-navy text-white shadow-cardhover hover:bg-orange transition-colors"
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export function PageLoader() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-offwhite dark:bg-navy-deep">
      <div className="flex flex-col items-center gap-5">
        <motion.div
          animate={{ x: [-12, 12, -12] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="grid place-items-center w-16 h-16 rounded-2xl bg-navy text-white"
        >
          <Truck size={32} strokeWidth={2.2} />
        </motion.div>
        <div className="h-1 w-40 rounded-full bg-hairline overflow-hidden">
          <motion.div
            className="h-full bg-orange-gradient"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: '60%' }}
          />
        </div>
        <p className="font-heading text-sm text-muted">Loading PrimeWay…</p>
      </div>
    </div>
  )
}
