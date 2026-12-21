import { useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { HOTEL } from '../data/hotel'
import { BedDouble, Clock, UtensilsCrossed } from 'lucide-react'
import { BrandIcon, EASE, EASE_IO, Reveal, Words } from './ui'

const FACT_ICONS = { clock: Clock, bed: BedDouble, dine: UtensilsCrossed } as const
const FACTS = [
  { icon: 'clock', top: '24-hour', bottom: 'Front desk' },
  { icon: 'bed', top: '29 Rooms', bottom: '& suites' },
  { icon: 'dine', top: '4 Places', bottom: 'to dine' },
] as const

/** Giant pale words drift past an arch that opens from the floor up. */
export function Story() {
  const ref = useRef<HTMLDivElement>(null)
  const archRef = useRef<HTMLDivElement>(null)
  const opened = useInView(archRef, { once: true, amount: 0.2 })
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const k = still ? 0 : 1
  const topX = useTransform(scrollYProgress, [0, 1], [`${8 * k}%`, `${-8 * k}%`])
  const photoY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const bottomX = useTransform(scrollYProgress, [0, 1], [`${-10 * k}%`, `${6 * k}%`])

  return (
    <section className="story" id="story" aria-label={`About ${HOTEL.name}`}>
      <div className="head">
        <Words className="head__title" text="Welcome home" />
        <Reveal delay={0.15}><p className="head__line">Your stay, beautifully connected.</p></Reveal>
      </div>

      <div className="story__stage" ref={ref}>
        <motion.p className="story__word story__word--top" style={{ x: topX }} aria-hidden="true">{HOTEL.display[0]}</motion.p>
        <div className="arch" ref={archRef}>
          <motion.div className="arch__open" initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} animate={opened ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined} transition={{ duration: 1.6, ease: EASE_IO }}>
            <motion.img style={{ y: photoY }} src="img/story.jpg" alt={`${HOTEL.name} lit up at night`} initial={{ scale: 1.2 }} animate={opened ? { scale: 1 } : undefined} transition={{ duration: 2.6, ease: EASE }} loading="lazy" decoding="async" />
          </motion.div>
        </div>
        <motion.p className="story__word story__word--bottom" style={{ x: bottomX }} aria-hidden="true">{HOTEL.display[1]}</motion.p>
      </div>

      <Words as="p" className="story__text" text="Dining, housekeeping, the city and the front desk are now one tap away." italicFrom={10} />

      <Reveal className="promise">
        <ul>
          {FACTS.map((fact) => {
            const Icon = FACT_ICONS[fact.icon]
            return (
              <li key={fact.top}>
                <span className="promise__ic"><BrandIcon name={fact.icon} size={38}><Icon size={24} strokeWidth={1.1} aria-hidden="true" /></BrandIcon></span>
                <p>{fact.top}<br />{fact.bottom}</p>
              </li>
            )
          })}
        </ul>
      </Reveal>

    </section>
  )
}
