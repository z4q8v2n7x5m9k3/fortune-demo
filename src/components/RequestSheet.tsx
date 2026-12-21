import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Minus, Plus } from 'lucide-react'
import { HOTEL, REQUESTS, type RequestId } from '../data/hotel'
import { ServiceIcon } from './serviceIcons'
import { Sheet } from './Sheet'
import { EASE, WhatsAppIcon } from './ui'

const PHOTO: Partial<Record<RequestId, string>> = { housekeeping: 'img/tile-housekeeping.jpg', table: 'img/tile-table.jpg', laundry: 'img/tile-laundry.jpg', wake: 'img/tile-wake.jpg', cab: 'img/tile-cab.jpg' }

interface Props {
  id: RequestId
  pick?: string
  room: string | null
  onClose: () => void
}

/**
 * The step between a button and WhatsApp: the guest chooses, sees the exact message
 * the front desk will receive, and sends it with one tap.
 */
export function RequestSheet({ id, pick, room, onClose }: Props) {
  const form = REQUESTS[id]
  const [chosen, setChosen] = useState<string[]>(pick ? [pick] : [])
  const [when, setWhen] = useState(form.when?.[0] ?? '')
  const [time, setTime] = useState('07:00')
  const [guests, setGuests] = useState(2)
  const [roomNo, setRoomNo] = useState(room ?? '')
  const [note, setNote] = useState('')

  const toggle = (item: string) => {
    if (!form.choices?.many) return setChosen([item])
    setChosen((list) => (list.includes(item) ? list.filter((value) => value !== item) : [...list, item]))
  }

  const lines = useMemo(() => {
    const out = [`Hello, I am a guest at ${HOTEL.brand} ${HOTEL.name}.`]
    if (id !== 'chat') out.push(`Request: ${form.title}`)
    if (chosen.length) out.push(`${id === 'table' ? 'At' : id === 'cab' ? 'To' : 'Needed'}: ${chosen.join(', ')}`)
    if (form.guests) out.push(`Guests: ${guests}`)
    if (form.clock) out.push(`Time: ${time}`)
    else if (when) out.push(`When: ${when}`)
    if (roomNo.trim()) out.push(`Room: ${roomNo.trim()}`)
    if (note.trim()) out.push(`Note: ${note.trim()}`)
    return out
  }, [id, form, chosen, guests, time, when, roomNo, note])

  const href = `https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
  const rise = (i: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: 0.12 + i * 0.07, ease: EASE } })

  return (
    <Sheet label={form.title} onClose={onClose} top>
      <header className="req__hero">
        <img src={PHOTO[id] ?? 'img/services.jpg'} alt="" />
        <span className="req__medal"><ServiceIcon id={id} size={30} /></span>
        <div><h2>{form.title}</h2><p>{form.line}</p></div>
      </header>

      {form.choices && (
        <motion.fieldset className="req__set" {...rise(1)}>
          <legend>{form.choices.label}</legend>
          <div className="chips">
            {form.choices.items.map((item) => {
              const on = chosen.includes(item)
              return <button key={item} type="button" className="chip" data-on={on} aria-pressed={on} onClick={() => toggle(item)}>{on && <Check size={13} strokeWidth={2} aria-hidden="true" />}{item}</button>
            })}
          </div>
        </motion.fieldset>
      )}

      {form.guests && (
        <motion.fieldset className="req__set req__set--row" {...rise(2)}>
          <legend>Guests</legend>
          <div className="stepper">
            <button type="button" onClick={() => setGuests((n) => Math.max(1, n - 1))} aria-label="Fewer guests"><Minus size={16} strokeWidth={1.5} aria-hidden="true" /></button>
            <b aria-live="polite">{guests}</b>
            <button type="button" onClick={() => setGuests((n) => Math.min(12, n + 1))} aria-label="More guests"><Plus size={16} strokeWidth={1.5} aria-hidden="true" /></button>
          </div>
        </motion.fieldset>
      )}

      {form.clock && (
        <motion.fieldset className="req__set req__set--row" {...rise(2)}>
          <legend>Wake me at</legend>
          <input className="req__time" type="time" value={time} onChange={(event) => setTime(event.target.value)} aria-label="Wake-up time" />
        </motion.fieldset>
      )}

      {form.when && (
        <motion.fieldset className="req__set" {...rise(3)}>
          <legend>When?</legend>
          <div className="chips">
            {form.when.map((item) => <button key={item} type="button" className="chip" data-on={when === item} aria-pressed={when === item} onClick={() => setWhen(item)}>{item}</button>)}
          </div>
        </motion.fieldset>
      )}

      <motion.div className="req__fields" {...rise(4)}>
        <label><span>Room</span><input type="text" inputMode="numeric" maxLength={8} placeholder="304" value={roomNo} onChange={(event) => setRoomNo(event.target.value)} /></label>
        <label><span>Anything to add?</span><input type="text" maxLength={120} placeholder="Optional" value={note} onChange={(event) => setNote(event.target.value)} /></label>
      </motion.div>

      <motion.div className="req__preview" {...rise(5)} aria-label="The message the front desk will receive">
        <small>Your message</small>
        {lines.map((line) => <p key={line}>{line}</p>)}
      </motion.div>

      <motion.a className="req__send" href={href} target="_blank" rel="noopener noreferrer" onClick={onClose} {...rise(6)}>
        <span><WhatsAppIcon size={20} /></span>Send on WhatsApp
      </motion.a>
      <p className="req__foot">Opens WhatsApp with this message ready. Nothing is sent until you press send there.</p>
    </Sheet>
  )
}
