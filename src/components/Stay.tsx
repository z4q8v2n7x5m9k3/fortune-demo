import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, ConciergeBell, Landmark, PhoneCall, UtensilsCrossed, Wifi, type LucideIcon } from 'lucide-react'
import { STAY, type SectionId } from '../data/hotel'
import { EASE, Ornament, Reveal, Words } from './ui'

export const ICONS: Record<SectionId, LucideIcon> = {
  dining: UtensilsCrossed,
  services: ConciergeBell,
  information: Wifi,
  explore: Landmark,
  contact: PhoneCall,
}

/** Tinted cards to swipe through: the centre one stands forward, its neighbours peek in. */
export function Stay({ onOpen }: { onOpen: (id: SectionId) => void }) {
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const inView = useInView(track, { amount: 0.35 })
  const pausedUntil = useRef(0)

  useEffect(() => {
    const el = track.current
    if (!el) return
    let frame = 0
    const measure = () => {
      const centre = el.scrollLeft + el.clientWidth / 2
      let best = 0
      let distance = Infinity
      Array.from(el.children).forEach((child, i) => {
        const card = child as HTMLElement
        const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - centre)
        if (d < distance) { distance = d; best = i }
      })
      setActive(best)
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  /** Slides the track sideways only: the page itself never moves. */
  const goTo = (i: number) => {
    const el = track.current
    if (!el) return
    const index = (i + STAY.length) % STAY.length
    const card = el.children[index] as HTMLElement
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' })
  }

  const hold = () => { pausedUntil.current = Date.now() + 9000 }

  // Moves to the next card on its own while the section is on screen and the guest is not touching it.
  useEffect(() => {
    if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const onPage = () => { pausedUntil.current = Math.max(pausedUntil.current, Date.now() + 1500) }
    window.addEventListener('scroll', onPage, { passive: true })
    const timer = setInterval(() => {
      if (Date.now() > pausedUntil.current) goTo(active + 1)
    }, 4200)
    return () => {
      clearInterval(timer)
      window.removeEventListener('scroll', onPage)
    }
  }, [inView, active])

  return (
    <section className="stay" id="stay" aria-labelledby="stay-title">
      <div className="head">
        <Ornament />
        <Words className="head__title" text="Your stay" />
        <Reveal delay={0.15}><p className="head__line" id="stay-title">Everything in the hotel, one tap away.</p></Reveal>
      </div>

      <motion.ul className="cards" ref={track} onPointerDown={hold} onTouchStart={hold} initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1.3, ease: EASE }}>
        {STAY.map((section, i) => {
          return (
            <li key={section.id} className="card" data-active={i === active} style={{ ['--t' as string]: section.tint }}>
              <button type="button" className="card__btn" onClick={() => { hold(); if (i === active) onOpen(section.id); else goTo(i) }} aria-label={`${section.title}: ${section.verb}`}>
                <span className="card__img"><img src={section.image} alt="" loading="lazy" decoding="async" /></span>
                <span className="card__num">0{i + 1} / 0{STAY.length}</span>
                <span className="card__title">{section.title}</span>
                <span className="card__line">{section.line}</span>
                <span className="card__go">{section.verb}<b aria-hidden="true"><ArrowUpRight size={16} strokeWidth={1.5} /></b></span>
              </button>
            </li>
          )
        })}
      </motion.ul>

      <div className="ctrl">
        <button type="button" className="ctrl__btn" onClick={() => { hold(); goTo(active - 1) }} aria-label="Previous"><ArrowLeft size={18} strokeWidth={1.4} aria-hidden="true" /></button>
        <div className="ctrl__meter" aria-hidden="true">
          <b>0{active + 1}</b>
          <span><i style={{ transform: `scaleX(${(active + 1) / STAY.length})` }} /></span>
          <em>0{STAY.length}</em>
        </div>
        <button type="button" className="ctrl__btn" onClick={() => { hold(); goTo(active + 1) }} aria-label="Next"><ArrowRight size={18} strokeWidth={1.4} aria-hidden="true" /></button>
      </div>
    </section>
  )
}
