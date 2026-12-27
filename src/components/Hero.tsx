import { useEffect, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { glideTo } from '../hooks/useSmoothScroll'
import { EASE } from './ui'

const SLIDES = [
  { src: 'img/hero.jpg', alt: 'The hotel at dusk', at: '40% 50%' },
  { src: 'img/hero-dining.jpg', alt: 'The restaurant, set for dinner', at: '50% 50%' },
  { src: 'img/hero-corridor.jpg', alt: 'A heritage corridor', at: '50% 50%' },
]

export function greeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

/** The photograph stays pinned and dims while the ivory sheet slides over it. */
export function Hero({ ready }: { ready: boolean }) {
  const { scrollY } = useScroll()
  const span = typeof window === 'undefined' ? 800 : window.innerHeight
  const dim = useTransform(scrollY, [0, span], [0, 0.6])
  const fade = useTransform(scrollY, [0, span * 0.5], [1, 0])
  // Once the sheet covers the photograph, stop painting it: the rest of the page scrolls lighter.
  const [covered, setCovered] = useState(false)
  const [shown, setShown] = useState(0)
  // The photographs change on their own while the hero is on screen.
  useEffect(() => {
    if (!ready || covered) return
    const timer = setInterval(() => setShown((i) => (i + 1) % SLIDES.length), 1500)
    return () => clearInterval(timer)
  }, [ready, covered])
  useMotionValueEvent(scrollY, 'change', (y) => setCovered(y > span * 1.05))

  return (
    <section className="hero" aria-label="Welcome" style={{ visibility: covered ? 'hidden' : 'visible' }}>
      <div className="hero__media">
        {SLIDES.map((slide, i) => (
          <img key={slide.src} src={slide.src} alt={i === shown ? slide.alt : ''} data-on={i === shown} style={{ objectPosition: slide.at }} decoding="async" />
        ))}
      </div>
      <div className="hero__shade" />
      <motion.div className="hero__dim" style={{ opacity: dim }} />

      <motion.div className="hv" style={{ opacity: fade }}>
        <motion.p className="hv__eyebrow" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ duration: 1.2, delay: 0.45 }}>
          <span>{greeting()}</span>
        </motion.p>
        {/* One fine copper line opens from its centre, then the words rise beneath it. */}
        <motion.div className="hv__rule" aria-hidden="true" initial={{ opacity: 0, scaleX: 0 }} animate={ready ? { opacity: 1, scaleX: 1 } : undefined} transition={{ duration: 1.3, delay: 0.5, ease: EASE }}></motion.div>
        <h1 className="hv__title" aria-label="Good to have you with us.">
          {['Good to have', 'you with us.'].map((line, i) => (
            <span key={line} aria-hidden="true">
              <motion.span initial={{ y: '110%' }} animate={ready ? { y: 0 } : undefined} transition={{ duration: 1.2, delay: 0.6 + i * 0.14, ease: EASE }}>{line}</motion.span>
            </span>
          ))}
        </h1>
        <motion.button type="button" className="hv__go" onClick={() => glideTo('welcome')} initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, delay: 1.3, ease: EASE }}>
          <span>Explore the hotel</span>
          <b aria-hidden="true"><ArrowDown size={17} strokeWidth={1.4} /></b>
        </motion.button>
        <div className="hv__dots" aria-hidden="true">{SLIDES.map((slide, i) => <i key={slide.src} data-on={i === shown} />)}</div>
      </motion.div>
    </section>
  )
}
