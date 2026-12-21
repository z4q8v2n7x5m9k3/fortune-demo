import { motion, useScroll } from 'framer-motion'
import { Phone } from 'lucide-react'
import { HOTEL } from '../data/hotel'
import { EASE, Logo } from './ui'

/** A floating white bar: menu, logo, call. A copper line under it tracks the scroll. */
export function Header({ onMenu, ready }: { onMenu: () => void; ready: boolean }) {
  const { scrollYProgress } = useScroll()

  return (
    <motion.header className="bar" initial={{ y: -90, opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : undefined} transition={{ duration: 1.1, delay: 0.2, ease: EASE }}>
      <button type="button" className="bar__btn bar__btn--menu" onClick={onMenu} aria-label="Open menu">
        <span className="burger" aria-hidden="true"><span /><span /></span>
      </button>
      <Logo />
      <a className="bar__btn bar__btn--end bar__btn--line" href={`tel:${HOTEL.phone}`} aria-label="Call the front desk"><Phone size={18} strokeWidth={1.5} aria-hidden="true" /></a>
      <motion.span className="bar__prog" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </motion.header>
  )
}
