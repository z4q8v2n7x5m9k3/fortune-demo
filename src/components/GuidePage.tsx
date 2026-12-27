import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Plus } from 'lucide-react'
import { GUIDE, type GuideEntry, type GuideId } from '../data/guide'
import type { RequestId } from '../data/hotel'
import { useLockScroll } from '../hooks/useLockScroll'
import { Glyph } from './Glyph'
import { EASE, EASE_IO } from './ui'

interface Props {
  start: GuideId
  /** False while another sheet is open on top, so Escape closes only that sheet. */
  front: boolean
  onClose: () => void
  onRequest: (id: RequestId, pick?: string) => void
  onDial: (id: string) => void
}

/** The guest guide: three chapters, each a list of short answers that unfold. */
export function GuidePage({ start, front, onClose, onRequest, onDial }: Props) {
  useLockScroll(true)
  const [id, setId] = useState<GuideId>(start)
  const [open, setOpen] = useState<string | null>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const chapter = GUIDE.find((item) => item.id === id) ?? GUIDE[0]

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && front && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, front])

  const change = (next: GuideId) => {
    setId(next)
    setOpen(null)
    scroller.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const act = (entry: GuideEntry) => {
    if (!entry.action) return
    if ('dial' in entry.action) onDial(entry.action.dial)
    else onRequest(entry.action.request, entry.action.pick)
  }

  return (
    <motion.div className="dm gd" role="dialog" aria-modal="true" aria-label="Guest guide" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.75, ease: EASE_IO }}>
      <div className="dm__scroll" ref={scroller}>
        <header className="dm__hero gd__hero">
          <AnimatePresence initial={false}>
            <motion.img key={chapter.image} src={chapter.image} alt="" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} />
          </AnimatePresence>
          <button type="button" className="dm__back" onClick={onClose} aria-label="Close the guide" autoFocus><ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" /></button>
          <div><h2>{chapter.title}</h2><p>{chapter.line}</p></div>
        </header>

        <nav className="dm__tabs gd__tabs" aria-label="Chapters">
          {GUIDE.map((item) => <button key={item.id} type="button" data-on={item.id === id} aria-pressed={item.id === id} onClick={() => change(item.id)}>{item.tab}</button>)}
        </nav>

        <motion.ul key={chapter.id} className="gd__list" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
          {chapter.entries.map((entry) => {
            const on = open === entry.title
            return (
              <li key={entry.title} className="ask" data-on={on}>
                <button type="button" className="ask__head" aria-expanded={on} onClick={() => setOpen(on ? null : entry.title)}>
                  <span className="ask__ic"><Glyph name={entry.icon} size={27} /></span>
                  <b>{entry.title}</b>
                  <span className="turn" aria-hidden="true"><Plus size={18} strokeWidth={1.4} /></span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div className="fold" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                      <div className="ask__more">
                        <p>{entry.text}</p>
                        {entry.action && <button type="button" className="act" onClick={() => act(entry)}>{entry.action.label}<ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" /></button>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </motion.ul>

        <button type="button" className="gd__help" onClick={() => onDial('front')}>
          <span><b>We are here to help</b><em>Front Desk, at any time</em></span><strong>9</strong>
        </button>
      </div>
    </motion.div>
  )
}
