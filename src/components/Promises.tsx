import { useEffect, useRef } from 'react'
import { AlarmClock, BedDouble, Clock, HandPlatter, Shirt, Sparkles, Stethoscope, UtensilsCrossed, Wifi, type LucideIcon } from 'lucide-react'
import { PROMISES, type Promise as Item } from '../data/hotel'
import { BrandIcon, Ornament, Words } from './ui'

const ICONS: Record<Item['icon'], LucideIcon> = {
  clock: Clock, bed: BedDouble, dine: UtensilsCrossed, tray: HandPlatter, wifi: Wifi,
  shirt: Shirt, doctor: Stethoscope, alarm: AlarmClock, sparkle: Sparkles,
}

const STEP = 14 // degrees between medallions
const RADIUS = 520 // wheel radius in px
const EDGE = 30 // degrees from the top at which a medallion has faded out

/** Medallions travel slowly round a large wheel; only the top arc is in view. */
export function Promises() {
  const wheel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wheel.current
    if (!el) return
    const items = Array.from(el.querySelectorAll<HTMLLIElement>('li'))
    const span = items.length * STEP
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let offset = 0
    let last = performance.now()
    let frame = 0
    let running = false

    const draw = () => items.forEach((li, i) => {
      const angle = ((((i * STEP + offset) % span) + span) % span) - span / 2
      const rad = (angle * Math.PI) / 180
      const x = RADIUS * Math.sin(rad)
      const y = RADIUS * (1 - Math.cos(rad))
      li.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(angle * 0.4).toFixed(2)}deg)`
      li.style.opacity = Math.max(0, Math.min(1, (EDGE - Math.abs(angle)) / 8)).toFixed(3)
    })

    const tick = (time: number) => {
      offset -= Math.min(time - last, 60) * 0.0042
      last = time
      draw()
      frame = requestAnimationFrame(tick)
    }

    // The wheel only turns while it is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running && !still) {
        running = true
        last = performance.now()
        frame = requestAnimationFrame(tick)
      } else if (!entry.isIntersecting && running) {
        running = false
        cancelAnimationFrame(frame)
      }
    })
    draw()
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  const doubled = [...PROMISES, ...PROMISES]

  return (
    <section className="promises" aria-label="Always included">
      <div className="head">
        <Ornament />
        <Words className="head__title" text="Always included" />
      </div>
      <div className="wheel" ref={wheel}>
        <ul>
          {doubled.map((item, i) => {
            const Icon = ICONS[item.icon]
            return (
              <li key={i} aria-hidden={i >= PROMISES.length}>
                <span className="wheel__medal"><BrandIcon name={item.icon} size={50}><Icon size={30} strokeWidth={1} aria-hidden="true" /></BrandIcon></span>
                <p>{item.lines[0]}<br />{item.lines[1]}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
