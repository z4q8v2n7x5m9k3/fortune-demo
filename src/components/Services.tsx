import { motion } from 'framer-motion'
import { REQUESTS, SERVICE_ORDER, type RequestId } from '../data/hotel'
import { EASE, Ornament, Reveal, Words } from './ui'

const TILE = { hide: { opacity: 0, y: 34 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } } }

/** Five things guests ask for most, each one tap from a ready message, and the way to the restaurants. */
export function Services({ onRequest, onDine }: { onRequest: (id: RequestId) => void; onDine: () => void }) {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <img className="services__bg" src="img/services.jpg" alt="" loading="lazy" decoding="async" />
      <div className="head">
        <Ornament />
        <Words className="head__title" text="At your service" />
        <Reveal delay={0.15}><p className="head__line" id="services-title">Tell us what you need.</p></Reveal>
      </div>
      <motion.ul className="svcs" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.25 }} variants={{ show: { transition: { staggerChildren: 0.11 } } }}>
        {SERVICE_ORDER.slice(0, 5).map((id) => (
          <motion.li key={id} variants={TILE}>
            <button type="button" className="svc" onClick={() => onRequest(id)}>
              <span><img src={`img/tile-${id}.jpg`} alt="" loading="lazy" decoding="async" /></span>
              <b>{REQUESTS[id].title}</b>
            </button>
          </motion.li>
        ))}
        <motion.li variants={TILE}>
          <button type="button" className="svc" onClick={onDine}>
            <span><img src="img/tile-table.jpg" alt="" loading="lazy" decoding="async" /></span>
            <b>Restaurants</b>
          </button>
        </motion.li>
      </motion.ul>
    </section>
  )
}
