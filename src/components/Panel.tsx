import { useEffect } from 'react'
import { motion, type PanInfo } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { whatsapp, type Entry, type RequestId, type Section } from '../data/hotel'
import { useLockScroll } from '../hooks/useLockScroll'
import { EASE } from './ui'

function Row({ entry, room, index, onRequest }: { entry: Entry; room: string | null; index: number; onRequest: (id: RequestId, pick?: string) => void }) {
  const href = entry.href ?? (entry.ask ? whatsapp(entry.ask, room) : undefined)
  const inner = (
    <>
      <span className="row__num">{String(index + 1).padStart(2, '0')}</span>
      <span className="row__label">{entry.label}</span>
      <span className="row__note">{entry.note}</span>
      {(href || entry.request) && <span className="row__go" aria-hidden="true"><ArrowUpRight size={15} strokeWidth={1.5} /></span>}
    </>
  )
  const motionProps = { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.28 + index * 0.06, ease: EASE } }
  if (entry.request) {
    const request = entry.request
    return <motion.button type="button" className="row" onClick={() => onRequest(request, entry.pick)} {...motionProps}>{inner}</motion.button>
  }
  if (!href) return <motion.div className="row" {...motionProps}>{inner}</motion.div>
  const external = href.startsWith('http')
  return <motion.a className="row" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...motionProps}>{inner}</motion.a>
}

/** A panel that rises from the bottom edge and can be pulled back down. */
export function Panel({ section, room, onClose, onRequest }: { section: Section; room: string | null; onClose: () => void; onRequest: (id: RequestId, pick?: string) => void }) {
  useLockScroll(true)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 110 || info.velocity.y > 600) onClose()
  }

  return (
    <motion.div className="panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
      <button type="button" className="panel__veil" onClick={onClose} aria-label="Close" tabIndex={-1} />
      <motion.div className="panel__sheet" role="dialog" aria-modal="true" aria-label={section.title} style={{ ['--t' as string]: section.tint }} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 32 }} drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.7 }} onDragEnd={onDragEnd}>
        <span className="panel__grip" aria-hidden="true" />
        <button type="button" className="panel__close" onClick={onClose} aria-label="Close" autoFocus><X size={18} strokeWidth={1.5} aria-hidden="true" /></button>

        <div className="panel__img">
          <img src={section.image} alt="" draggable={false} />
          <motion.h2 className="panel__title" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.16, ease: EASE }}>{section.title}</motion.h2>
        </div>
        <motion.p className="panel__line" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.22, ease: EASE }}>{section.line}</motion.p>

        <div className="panel__rows">
          {section.entries.map((entry, i) => <Row key={entry.label} entry={entry} room={room} index={i} onRequest={onRequest} />)}
        </div>
      </motion.div>
    </motion.div>
  )
}
