import { motion } from 'framer-motion'
import { REQUESTS, SERVICE_HINT, SERVICE_ORDER, type RequestId } from '../data/hotel'
import { ServiceIcon } from './serviceIcons'
import { EASE, Ornament, Reveal, Words } from './ui'

/** Six things guests ask for most, each one tap from a ready message. */
export function Services({ onRequest }: { onRequest: (id: RequestId) => void }) {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <img className="services__bg" src="img/services.jpg" alt="" loading="lazy" decoding="async" />
      <div className="head">
        <Ornament />
        <Words className="head__title" text="At your service" />
        <Reveal delay={0.15}><p className="head__line" id="services-title">Tell us what you need.</p></Reveal>
      </div>
      <ul className="tiles">
        {SERVICE_ORDER.slice(0, 6).map((id, i) => (
          <motion.li key={id} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease: EASE }}>
            <button type="button" className="tile" onClick={() => onRequest(id)}>
              <img className="tile__img" src={`img/tile-${id}.jpg`} alt="" loading="lazy" decoding="async" />
              <span className="tile__medal"><ServiceIcon id={id} /></span>
              <b>{REQUESTS[id].title}</b>
              <em>{SERVICE_HINT[id]}</em>
            </button>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
