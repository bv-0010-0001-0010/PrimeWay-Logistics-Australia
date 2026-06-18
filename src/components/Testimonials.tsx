import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '../data/content'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(id)
  }, [paused])

  const t = testimonials[index]

  return (
    <div
      className="max-w-3xl mx-auto"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative surface-card p-8 sm:p-12 text-center">
        <Quote className="mx-auto text-orange mb-6" size={40} />
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex justify-center gap-1 mb-5">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={20} className="fill-orange text-orange" />
              ))}
            </div>
            <p className="font-heading text-lg sm:text-xl leading-relaxed text-ink dark:text-white text-balance">
              “{t.quote}”
            </p>
            <div className="mt-7">
              <p className="font-display font-bold text-navy dark:text-white">{t.name}</p>
              <p className="text-sm text-muted dark:text-white/60">
                {t.role} · {t.company}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
            className="grid place-items-center w-10 h-10 rounded-full border border-hairline dark:border-white/15 text-navy dark:text-white hover:bg-navy hover:text-white transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-7 bg-orange' : 'w-2 bg-hairline dark:bg-white/20'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
            className="grid place-items-center w-10 h-10 rounded-full border border-hairline dark:border-white/15 text-navy dark:text-white hover:bg-navy hover:text-white transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
