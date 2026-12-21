import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HOTEL } from '../data/hotel'
import { EASE, EASE_IO } from './ui'

/** The studio's cover page: says plainly that this is a demo, then lets the viewer in. */
export function Entry({ onEnter }: { onEnter: () => void }) {
  const rise = (i: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: 0.5 + i * 0.12, ease: EASE } })
  return (
    <motion.div className="entry" role="dialog" aria-modal="true" aria-label="Demo preview" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: EASE_IO }}>
      <motion.img className="entry__photo" src="img/hero.jpg" alt="" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.2, ease: EASE }} />

      <div className="entry__mid">
        <motion.img className="entry__logo" src="img/studio-red.png" alt="RepixelX Studio" initial={{ clipPath: 'inset(0% 100% 0% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} transition={{ duration: 1.3, delay: 0.25, ease: EASE_IO }} />
        <motion.span className="entry__rule" {...rise(0)} aria-hidden="true" />
        <motion.h1 {...rise(1)}>guest experience demo</motion.h1>
        <motion.p className="entry__for" {...rise(2)}>for {HOTEL.brand} {HOTEL.name}</motion.p>
      </div>

      <motion.div className="entry__foot" {...rise(3)}>
        <button type="button" className="entry__go" onClick={onEnter} autoFocus>
          <span>enter</span><b aria-hidden="true"><ArrowRight size={18} strokeWidth={1.5} /></b>
        </button>
        <p>demo only · sample content</p>
      </motion.div>
    </motion.div>
  )
}
