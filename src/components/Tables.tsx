import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { VENUES } from '../data/guide'
import { EASE, Reveal, Words } from './ui'

/** The restaurants: wide photographs to swipe, one at a time, with the name and arrows beneath; the hotel's description unfolds on request. */
export function Tables() {
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const last = VENUES.length - 1
  const venue = VENUES[active]
  /** The card the arrows are heading for, so quick taps are never lost while the track is still moving. */
  const aim = useRef(0)
  const gliding = useRef(0)

  /** Distance from one card to the next. */
  const step = (el: HTMLUListElement) => (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft

  useEffect(() => {
    const el = track.current
    if (!el) return
    const measure = () => {
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      if (Date.now() < gliding.current) return
      aim.current = atEnd ? last : Math.round(el.scrollLeft / step(el))
      setActive(aim.current)
    }
    el.addEventListener('scroll', measure, { passive: true })
    return () => el.removeEventListener('scroll', measure)
  }, [last])

  const move = (by: number) => {
    const el = track.current
    if (!el) return
    aim.current = (aim.current + by + VENUES.length) % VENUES.length
    gliding.current = Date.now() + 900
    setActive(aim.current)
    el.scrollTo({ left: aim.current * step(el), behavior: 'smooth' })
  }

  return (
    <section className="tables" id="tables" aria-labelledby="tables-title">
      <div className="head">
        <Words className="head__title" text="Where to dine" />
        <Reveal delay={0.15}><p className="head__line" id="tables-title">Indian, Continental and regional.</p></Reveal>
      </div>
      <Reveal>
        <ul className="rooms" ref={track} onPointerDown={() => { gliding.current = 0 }} onTouchStart={() => { gliding.current = 0 }}>
          {VENUES.map((item) => (
            <li key={item.name}>
              <img src={item.image} alt={item.name} loading="lazy" decoding="async" style={{ objectPosition: item.at }} />
            </li>
          ))}
        </ul>
        <div className="rooms__bar">
          <div className="rooms__name" aria-live="polite"><b>{venue.name}</b><em>{venue.kind}</em></div>
          <div className="rooms__nav">
            <button type="button" onClick={() => move(-1)} aria-label="Previous restaurant"><ArrowLeft size={20} strokeWidth={1.3} aria-hidden="true" /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next restaurant"><ArrowRight size={20} strokeWidth={1.3} aria-hidden="true" /></button>
          </div>
        </div>
        <div className="rooms__more">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Show less' : 'About this restaurant'}</button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div className="fold" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
                <p>{venue.text}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  )
}
