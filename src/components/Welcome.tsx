import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { LETTER } from '../data/guide'
import { EASE, Reveal, Words } from './ui'

/** The hotel in a square photograph, then the opening of the General Manager's letter on open paper. */
export function Welcome({ onRead }: { onRead: () => void }) {
  return (
    <section className="hello" id="welcome" aria-label="A warm welcome">
      <div className="head">
        <Words className="head__title" text="A warm welcome" />
      </div>
      <Reveal className="hello__photo">
        {/* The photograph settles slowly into its frame. */}
        <motion.img src="img/hero.jpg" alt="The hotel at dusk" loading="lazy" decoding="async" initial={{ scale: 1.14 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, ease: EASE }} />
      </Reveal>
      <Reveal className="hello__letter" delay={0.12}>
        <h3>Dear Guest,</h3>
        <p>{LETTER[0]}</p>
        <footer>
          <b>General Manager</b>
          <button type="button" onClick={onRead}>Read all<ArrowRight size={18} strokeWidth={1.4} aria-hidden="true" /></button>
        </footer>
      </Reveal>
    </section>
  )
}
