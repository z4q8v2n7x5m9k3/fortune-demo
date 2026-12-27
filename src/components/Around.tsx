import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PLACES, SISTER, type RequestId } from '../data/hotel'
import { Reveal, Words } from './ui'

/** A short list of the city's landmarks: each opens the map, and a cab is one tap away. */
export function Around({ onRequest }: { onRequest: (id: RequestId) => void }) {
  return (
    <section className="around" id="around" aria-labelledby="around-title">
      <div className="city__photo">
        <img src={PLACES.image} alt="" loading="lazy" decoding="async" />
        <Words className="head__title" text="Around Jammu" />
        <p id="around-title">{PLACES.line}</p>
      </div>
      <Reveal className="city">
        <ul>
          {PLACES.list.map((place) => (
            <li key={place.name}>
              <a href={place.href} target="_blank" rel="noopener noreferrer" aria-label={`${place.name}, open the map`}>
                <span><b>{place.name}</b>{place.line}</span><ArrowUpRight size={22} strokeWidth={1.1} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className="city__cab" onClick={() => onRequest('cab')}>Arrange a cab<ArrowRight size={18} strokeWidth={1.4} aria-hidden="true" /></button>
      </Reveal>
      <Reveal className="sister">
        <a href={SISTER.href} target="_blank" rel="noopener noreferrer" aria-label={`${SISTER.name}, open the map`}>
          <div>
            <b>Stay with our sister hotel</b>
            <p>{SISTER.name}</p>
            <span><i><ArrowUpRight size={21} strokeWidth={1.3} aria-hidden="true" /></i>View map</span>
          </div>
          <figure><img src={SISTER.image} alt="" loading="lazy" decoding="async" /></figure>
        </a>
      </Reveal>
    </section>
  )
}
