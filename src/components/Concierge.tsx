import { ArrowUpRight, Phone } from 'lucide-react'
import { HOTEL, whatsapp } from '../data/hotel'
import { BrandIcon, Ornament, Reveal, WhatsAppIcon, Words } from './ui'

/** The last word: a photograph, one line, and two ways to reach the front desk. */
export function Concierge({ room }: { room: string | null }) {
  return (
    <section className="concierge" aria-labelledby="concierge-title">
      <div className="head">
        <Ornament />
        <Words className="head__title" text="Anything at all, day or night." />
        <Reveal delay={0.15}><p className="head__line" id="concierge-title">The front desk is one message away.</p></Reveal>
      </div>

      <Reveal className="reach" delay={0.1}>
        <a className="reach__btn reach__btn--navy" href={whatsapp('Hello, I am a guest at the hotel.', room)} target="_blank" rel="noopener noreferrer">
          <span><WhatsAppIcon size={18} /></span>Message
        </a>
        <a className="reach__btn" href={`tel:${HOTEL.phone}`}>
          <span><Phone size={16} strokeWidth={1.5} aria-hidden="true" /></span>Call
        </a>
      </Reveal>
      <p className="reach__num">{HOTEL.phoneLabel}</p>
    </section>
  )
}
