import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Phone, X } from 'lucide-react'
import { HOTEL, whatsapp } from '../data/hotel'
import { useLockScroll } from '../hooks/useLockScroll'
import { EASE, EASE_IO, Logo, WhatsAppIcon } from './ui'

const LINKS = [
  ['Welcome', 'welcome'], ['Guest services', 'services'], ['Quick dial', 'directory'], ['House rules & safety', 'stay'],
  ['Restaurants', 'tables'], ['Wi-Fi', 'wifi'], ['Explore Jammu', 'around'],
] as const

interface Props {
  room: string | null
  onClose: () => void
  /** Receives the id of the part of the page to open. */
  onGo: (target: string) => void
}

/** A navy curtain drops from the top; the links rise into it one by one. */
export function Menu({ room, onClose, onGo }: Props) {
  useLockScroll(true)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])


  return (
    <motion.div className="menu" role="dialog" aria-modal="true" aria-label="Menu" initial={{ clipPath: 'inset(0% 0% 100% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} exit={{ clipPath: 'inset(0% 0% 100% 0%)' }} transition={{ duration: 0.9, ease: EASE_IO }}>
      <div className="menu__sheet">
        <img className="menu__bg" src="img/hero-dining.jpg" alt="" />
        <div className="bar bar--static">
          <button type="button" className="bar__btn bar__btn--menu" onClick={onClose} aria-label="Close menu" autoFocus>
            <X size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
          <Logo />
          <span className="bar__btn" aria-hidden="true" />
        </div>

        <nav className="menu__nav">
          {LINKS.map(([label, target], i) => (
            <span className="w w--block" key={label}>
              <motion.button type="button" className="menu__link" onClick={() => onGo(target)} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.34 + i * 0.07, ease: EASE }}>
                <span>{label}</span>
              </motion.button>
            </span>
          ))}
        </nav>

        <motion.div className="menu__foot" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.85, ease: EASE }}>
          <div className="menu__cta">
            <a href={`tel:${HOTEL.phone}`} aria-label="Call reception"><Phone size={20} strokeWidth={1.4} aria-hidden="true" /></a>
            <a href={whatsapp('Hello, I am a guest at the hotel.', room)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp the front desk"><WhatsAppIcon size={22} /></a>
          </div>
          <p>{HOTEL.address}</p>
        </motion.div>
      </div>
    </motion.div>
  )
}
