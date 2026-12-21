import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Minus, Plus } from 'lucide-react'
import { HOTEL, ROOM_MENU } from '../data/hotel'
import { useLockScroll } from '../hooks/useLockScroll'
import { Sheet } from './Sheet'
import { EASE, EASE_IO, WhatsAppIcon } from './ui'

const rupees = (value: number) => `\u20B9${value.toLocaleString('en-IN')}`

/** The in-room dining menu: pick a course, add dishes, review, and send the order on WhatsApp. */
export function DiningMenu({ room, onClose }: { room: string | null; onClose: () => void }) {
  useLockScroll(true)
  const [course, setCourse] = useState(ROOM_MENU[0].id)
  const [cart, setCart] = useState<Record<string, number>>({})
  const [review, setReview] = useState(false)
  const [roomNo, setRoomNo] = useState(room ?? '')
  const [note, setNote] = useState('')

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && !review && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, review])

  const change = (name: string, by: number) => setCart((items) => {
    const next = { ...items, [name]: Math.max(0, (items[name] ?? 0) + by) }
    if (!next[name]) delete next[name]
    return next
  })

  const chosen = useMemo(() => ROOM_MENU.flatMap((c) => c.dishes).filter((dish) => cart[dish.name]), [cart])
  const count = chosen.reduce((sum, dish) => sum + cart[dish.name], 0)
  const total = chosen.reduce((sum, dish) => sum + cart[dish.name] * dish.price, 0)
  const current = ROOM_MENU.find((c) => c.id === course) ?? ROOM_MENU[0]

  const lines = [
    `Hello, I am a guest at ${HOTEL.brand} ${HOTEL.name}.`,
    'In-room dining order:',
    ...chosen.map((dish) => `${cart[dish.name]} x ${dish.name}`),
    `Total: ${rupees(total)}`,
    ...(roomNo.trim() ? [`Room: ${roomNo.trim()}`] : []),
    ...(note.trim() ? [`Note: ${note.trim()}`] : []),
  ]
  const href = `https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`

  return (
    <motion.div className="dm" role="dialog" aria-modal="true" aria-label="In-room dining menu" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.75, ease: EASE_IO }}>
      <div className="dm__scroll">
        <header className="dm__hero">
          <img src="img/tile-dining.jpg" alt="" />
          <button type="button" className="dm__back" onClick={onClose} aria-label="Close menu"><ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" /></button>
          <div>
            <small>In-room dining</small>
            <h2>The <em>menu</em></h2>
            <p>Brought to your door.</p>
          </div>
        </header>

        <nav className="dm__tabs" aria-label="Courses">
          {ROOM_MENU.map((c) => (
            <button key={c.id} type="button" data-on={c.id === course} aria-pressed={c.id === course} onClick={() => setCourse(c.id)}>{c.title}</button>
          ))}
        </nav>

        <AnimatePresence mode="wait" initial={false}>
          <motion.section key={current.id} className="dm__list" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
            <p className="dm__hours"><i />{current.hours}<i /></p>
            <ul>
              {current.dishes.map((dish) => {
                const qty = cart[dish.name] ?? 0
                return (
                  <li key={dish.name} className="dish">
                    <span className="dish__dot" data-veg={dish.veg} aria-label={dish.veg ? 'Vegetarian' : 'Non-vegetarian'} />
                    <div className="dish__text">
                      <b>{dish.name}</b>
                      <em>{dish.note}</em>
                      <span>{rupees(dish.price)}</span>
                    </div>
                    {qty === 0 ? (
                      <button type="button" className="dish__add" onClick={() => change(dish.name, 1)} aria-label={`Add ${dish.name}`}>Add<Plus size={14} strokeWidth={1.8} aria-hidden="true" /></button>
                    ) : (
                      <div className="dish__qty">
                        <button type="button" onClick={() => change(dish.name, -1)} aria-label={`One less ${dish.name}`}><Minus size={14} strokeWidth={1.8} aria-hidden="true" /></button>
                        <b aria-live="polite">{qty}</b>
                        <button type="button" onClick={() => change(dish.name, 1)} aria-label={`One more ${dish.name}`}><Plus size={14} strokeWidth={1.8} aria-hidden="true" /></button>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </motion.section>
        </AnimatePresence>
        <p className="dm__fine">Sample menu for this demo. Dishes and prices will be the hotel's own.</p>
      </div>

      <AnimatePresence>
        {count > 0 && (
          <motion.button type="button" className="dm__bar" onClick={() => setReview(true)} initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 90, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
            <span><b>{count}</b>{count === 1 ? 'item' : 'items'}</span>
            <strong>{rupees(total)}</strong>
            <em>Review order<i><ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" /></i></em>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {review && (
          <Sheet label="Your order" onClose={() => setReview(false)} top>
            <header className="ord__head"><small>In-room dining</small><h2>Your order</h2></header>
            <ul className="ord__list">
              {chosen.map((dish) => (
                <li key={dish.name}><b>{cart[dish.name]} ×</b><span>{dish.name}</span><em>{rupees(cart[dish.name] * dish.price)}</em></li>
              ))}
              <li className="ord__total"><span>Total</span><em>{rupees(total)}</em></li>
            </ul>
            <div className="req__fields">
              <label><span>Room</span><input type="text" inputMode="numeric" maxLength={8} placeholder="304" value={roomNo} onChange={(event) => setRoomNo(event.target.value)} /></label>
              <label><span>Anything to add?</span><input type="text" maxLength={120} placeholder="Less spicy, no onion…" value={note} onChange={(event) => setNote(event.target.value)} /></label>
            </div>
            <a className="req__send" href={href} target="_blank" rel="noopener noreferrer" onClick={() => { setReview(false); onClose() }}>
              <span><WhatsAppIcon size={20} /></span>Send order on WhatsApp
            </a>
            <p className="req__foot">Opens WhatsApp with your order ready. Nothing is sent until you press send there.</p>
          </Sheet>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
