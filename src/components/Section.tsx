import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
  light = false,
}: {
  eyebrow: string
  title: string
  intro?: string
  align?: 'center' | 'left'
  light?: boolean
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <Reveal className={`max-w-2xl ${alignClass}`}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2
        className={`font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.1] ${
          light ? 'text-white' : 'text-navy dark:text-white'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? 'text-white/80' : 'text-muted dark:text-white/70'
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  )
}
