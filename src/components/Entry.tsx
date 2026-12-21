import { useState } from 'react'
import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { ArrowRight } from 'lucide-react'
import { HOTEL } from '../data/hotel'
import { EASE, EASE_IO } from './ui'

/** The studio's cover page: says plainly that this is a demo, then lets the viewer in. */
const isDesktop = () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1100px) and (hover: hover) and (pointer: fine)').matches

export function Entry({ onEnter }: { onEnter: () => void }) {
  const [desktop] = useState(isDesktop)
  if (desktop) return <DesktopGate onEnter={onEnter} />
  return <Cover onEnter={onEnter} />
}

/** On a computer: the page is made for phones, so offer a code to scan. */
function DesktopGate({ onEnter }: { onEnter: () => void }) {
  const rise = (i: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: 0.3 + i * 0.12, ease: EASE } })
  return (
    <motion.div className="gate" role="dialog" aria-modal="true" aria-label="Open on your phone" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <motion.div className="gate__photo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }}><img src="img/hero.jpg" alt="" /></motion.div>
      <div className="gate__side">
        <motion.img className="gate__logo" src="img/studio-red.png" alt="RepixelX Studio" {...rise(0)} />
        <motion.h1 {...rise(1)}>made for your phone</motion.h1>
        <motion.p className="gate__for" {...rise(2)}>guest experience demo for {HOTEL.brand} {HOTEL.name}</motion.p>
        <motion.div className="gate__qr" {...rise(3)}><QRCodeSVG value={window.location.href} size={168} fgColor="#17171a" bgColor="#ffffff" level="M" /></motion.div>
        <motion.p className="gate__hint" {...rise(4)}>scan with your phone camera</motion.p>
        <motion.button type="button" className="gate__skip" onClick={onEnter} {...rise(5)}>or continue on this screen<ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" /></motion.button>
      </div>
    </motion.div>
  )
}

function Cover({ onEnter }: { onEnter: () => void }) {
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
