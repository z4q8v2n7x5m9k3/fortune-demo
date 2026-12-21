import { motion } from 'framer-motion'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { HOTEL, maps, whatsapp } from '../data/hotel'
import { EASE } from './ui'
import { greeting } from './Hero'

/** Sits under the page: the last section lifts away and the footer is revealed beneath it. */
export function Footer({ room }: { room: string | null }) {
  return (
    <footer className="foot">
      <motion.div className="foot__card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.1, ease: EASE }}>
        <span className="foot__logo"><img src="img/fortune-white.png" alt={HOTEL.brand} width={720} height={195} /><i>{HOTEL.name.replace(' ', ' · ')}</i></span>
        <p className="foot__hello">{greeting()}</p>
        <p className="foot__thanks">Thank you for staying with us.</p>
        <div className="foot__links">
          <a href={`tel:${HOTEL.phone}`} aria-label="Call reception"><Phone size={22} strokeWidth={1.3} aria-hidden="true" /></a>
          <a href={whatsapp('Hello, I am a guest at the hotel.', room)} target="_blank" rel="noopener noreferrer" aria-label="Message the front desk"><MessageCircle size={22} strokeWidth={1.3} aria-hidden="true" /></a>
          <a href={maps(HOTEL.mapsQuery)} target="_blank" rel="noopener noreferrer" aria-label="Directions"><MapPin size={22} strokeWidth={1.3} aria-hidden="true" /></a>
        </div>
      </motion.div>
      <p className="foot__address">{HOTEL.address}</p>
      <p className="foot__times">Check-in {HOTEL.checkIn}<i />Check-out {HOTEL.checkOut}</p>
      <p className="foot__word" aria-hidden="true">{HOTEL.display[0]}</p>
    </footer>
  )
}
