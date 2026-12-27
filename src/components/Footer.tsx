import { HOTEL, maps, whatsapp } from '../data/hotel'
import { Reveal } from './ui'

/** The page ends at the hotel itself, lit at dusk, and three quiet lines. */
export function Footer({ room }: { room: string | null }) {
  return (
    <footer className="end">
      <img className="end__photo" src="img/hero.jpg" alt="The hotel at dusk" loading="lazy" decoding="async" />
      <Reveal className="end__body">
        <p className="end__thanks">Thank you for staying with us.</p>
        <p className="end__address">{HOTEL.address}<br />{HOTEL.phoneLabel}</p>
        <nav className="end__ways" aria-label="Reach the hotel">
          <a href={`tel:${HOTEL.phone}`}>Call</a>
          <a href={whatsapp('Hello, I am a guest at the hotel.', room)} target="_blank" rel="noopener noreferrer">Message</a>
          <a href={maps(HOTEL.mapsQuery)} target="_blank" rel="noopener noreferrer">Directions</a>
        </nav>
        <div className="end__sign">
          <img src="img/fortune-white.png" alt={`${HOTEL.brand} ${HOTEL.name}`} width={720} height={195} />
          <p>{HOTEL.member}<br />{HOTEL.company}</p>
        </div>
      </Reveal>
    </footer>
  )
}
