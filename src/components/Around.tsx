import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { SECTIONS, type RequestId } from '../data/hotel'
import { ServiceIcon } from './serviceIcons'
import { EASE, Ornament, Reveal, Words } from './ui'

const explore = SECTIONS.find((section) => section.id === 'explore')!

/** A short list of the city's landmarks: each opens the map, and a cab is one tap away. */
export function Around({ onRequest }: { onRequest: (id: RequestId) => void }) {
  return (
    <section className="around" id="around" aria-labelledby="around-title">
      <div className="head">
        <Ornament />
        <Words className="head__title" text="Around Jammu" />
        <Reveal delay={0.15}><p className="head__line" id="around-title">{explore.line}</p></Reveal>
      </div>
      <Reveal className="around__photo"><img src={explore.image} alt="" loading="lazy" decoding="async" /><span><MapPin size={13} strokeWidth={1.5} aria-hidden="true" />Jammu, the city of temples</span></Reveal>
      <ol className="around__list">
        {explore.entries.map((place, i) => (
          <motion.li key={place.label} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }}>
            <a href={place.href} target="_blank" rel="noopener noreferrer">
              <span>0{i + 1}</span><b>{place.label}</b><em>Open map</em><i aria-hidden="true"><ArrowUpRight size={16} strokeWidth={1.4} /></i>
            </a>
          </motion.li>
        ))}
      </ol>
      <Reveal className="around__cta">
        <button type="button" className="pill pill--navy pill--wide" onClick={() => onRequest('cab')}><span className="pill__ic" aria-hidden="true"><ServiceIcon id="cab" size={26} /></span>Arrange a cab<b aria-hidden="true"><ArrowUpRight size={16} strokeWidth={1.5} /></b></button>
      </Reveal>
    </section>
  )
}
