import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

/** Shared dark-luxury page frame with a glass card and a soft entrance animation. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <main className="shell">
      <motion.section
        className="glass-card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {children}
      </motion.section>
    </main>
  )
}
