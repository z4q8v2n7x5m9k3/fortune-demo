import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HOTEL } from '../data/hotel'
import { EASE, EASE_IO } from './ui'

/** The studio's cover page: says plainly that this is a demo, then lets the viewer in. */
export function Entry({ onEnter }: { onEnter: () => void }) {
  const [logo, setLogo] = useState(true)
  const rise = (i: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: 0.2 + i * 0.12, ease: EASE } })
  return (
    <motion.div className="entry" role="dialog" aria-modal="true" aria-label="Demo preview" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: EASE_IO }}>
      <motion.div className="entry__studio" {...rise(0)}>
        {logo ? <img src="img/studio.png" alt="RepixelX Studio" onError={() => setLogo(false)} /> : <b>RepixelX <em>Studio</em></b>}
      </motion.div>

      <div className="entry__mid">
        <motion.span className="entry__tag" {...rise(1)}>Demo preview</motion.span>
        <motion.h1 {...rise(2)}>In-house guest experience</motion.h1>
        <motion.p className="entry__for" {...rise(3)}>prepared for <em>{HOTEL.brand} {HOTEL.name}</em></motion.p>
        <motion.span className="entry__rule" {...rise(4)} aria-hidden="true" />
        <motion.p className="entry__note" {...rise(5)}>
          This is a demo made to show the idea. It is not the final product: photos, menu, prices and Wi-Fi details are samples and will be replaced with the hotel&rsquo;s own.
        </motion.p>
      </div>

      <motion.button type="button" className="entry__go" onClick={onEnter} autoFocus {...rise(6)}>
        <span>Enter the demo</span><b aria-hidden="true"><ArrowRight size={18} strokeWidth={1.5} /></b>
      </motion.button>
    </motion.div>
  )
}
