import { motion } from 'framer-motion'
import { EASE_IO, Logo } from './ui'

/** The logo sits pale, colour fills it from left to right, then the sheet lifts away. */
export function Loader() {
  return (
    <motion.div className="loader" role="status" aria-label="Loading" exit={{ y: '-100%' }} transition={{ duration: 1, ease: EASE_IO }}>
      <div className="loader__logo">
        <div className="loader__ghost" aria-hidden="true"><Logo size="lg" /></div>
        <div className="loader__fill"><Logo size="lg" /></div>
      </div>
    </motion.div>
  )
}
