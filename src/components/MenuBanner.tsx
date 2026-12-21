import { ArrowUpRight } from 'lucide-react'
import { ROOM_MENU } from '../data/hotel'
import { Reveal, Words } from './ui'

/** The doorway to the in-room dining menu: one photograph, the courses, one button. */
export function MenuBanner({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="mb" id="menu" aria-label="In-room dining menu">
      <div className="head">
        <Words className="head__title" text="The menu" />
        <Reveal className="head__sub" delay={0.2}>Order to your room, any time of day.</Reveal>
      </div>
      <Reveal delay={0.1}>
        <button type="button" className="mb__card" onClick={onOpen}>
          <img src="img/tile-dining.jpg" alt="" loading="lazy" decoding="async" />
          <span className="mb__courses">{ROOM_MENU.map((course) => <i key={course.id}>{course.title}</i>)}</span>
          <span className="mb__go">View the menu<b aria-hidden="true"><ArrowUpRight size={16} strokeWidth={1.5} /></b></span>
        </button>
      </Reveal>
    </section>
  )
}
