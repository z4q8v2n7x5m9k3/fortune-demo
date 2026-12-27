import { Phone } from 'lucide-react'
import { HOTEL, whatsapp } from '../data/hotel'
import { Reveal, WhatsAppIcon } from './ui'

/** The last word: the front desk itself, one line, and two ways to reach it. */
export function Concierge({ room }: { room: string | null }) {
  return (
    <section className="desk" aria-label="Contact the front desk">
      <Reveal className="desk__card">
        <img src="img/contact.jpg" alt="" loading="lazy" decoding="async" />
        <div className="desk__body">
          <h2 className="desk__title">Anything at all,<br />day or night.</h2>
          <p>The front desk is always here for you.</p>
          <div className="desk__ways">
            <a className="desk__main" href={whatsapp('Hello, I am a guest at the hotel.', room)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} />Message us</a>
            <a href={`tel:${HOTEL.phone}`}><Phone size={18} strokeWidth={1.5} aria-hidden="true" />Call</a>
          </div>
          <dl>
            <div><dt>From your room</dt><dd>Dial 9</dd></div>
            <div><dt>From outside</dt><dd>{HOTEL.phoneLabel}</dd></div>
          </dl>
        </div>
      </Reveal>
    </section>
  )
}
