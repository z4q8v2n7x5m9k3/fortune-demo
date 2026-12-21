import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Star } from 'lucide-react'
import { HOTEL } from '../data/hotel'
import { EASE, Ornament, Reveal, Words } from './ui'

const WORDS = ['', 'We are sorry', 'We can do better', 'Thank you', 'Glad you enjoyed it', 'Wonderful']

/** Five stars; the rating goes to the hotel on WhatsApp so someone can act on it the same day. */
export function Feedback({ room }: { room: string | null }) {
  const [stars, setStars] = useState(0)
  const text = [`Feedback for ${HOTEL.brand} ${HOTEL.name}: ${stars} out of 5 stars.`, room ? `Room: ${room}` : '', 'My comments: '].filter(Boolean).join('\n')

  return (
    <section className="rate" aria-labelledby="rate-title">
      <div className="head">
        <Ornament />
        <Words className="head__title" text="How is your stay?" />
        <Reveal delay={0.15}><p className="head__line" id="rate-title">One tap tells the manager.</p></Reveal>
      </div>
      <Reveal className="rate__card">
        <div className="rate__stars" role="radiogroup" aria-label="Rate your stay">
          {[1, 2, 3, 4, 5].map((n) => (
            <motion.button key={n} type="button" role="radio" aria-checked={stars === n} aria-label={`${n} star${n > 1 ? 's' : ''}`} data-on={n <= stars} whileTap={{ scale: 0.8 }} onClick={() => setStars(n)}>
              <Star size={30} strokeWidth={1.1} aria-hidden="true" />
            </motion.button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={stars} className="rate__word" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: EASE }}>{stars ? WORDS[stars] : 'Tap a star'}</motion.p>
        </AnimatePresence>
        {stars > 0 && (
          <motion.a className="pill pill--navy" href={`https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            Share with the manager<b aria-hidden="true"><ArrowUpRight size={16} strokeWidth={1.5} /></b>
          </motion.a>
        )}
      </Reveal>
    </section>
  )
}
