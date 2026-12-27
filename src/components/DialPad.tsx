import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Phone } from 'lucide-react'
import { EXTENSIONS, type Extension } from '../data/guide'
import { HOTEL, type RequestId } from '../data/hotel'
import { copyText } from '../hooks/copyText'
import { Glyph } from './Glyph'
import { Sheet } from './Sheet'
import { EASE, Reveal, WhatsAppIcon, Words } from './ui'

const [front, ...rest] = EXTENSIONS
/** Names shortened to fit one line; the sheet shows the full name. */
const SHORT: Record<string, string> = { laundry: 'Laundry & Valet' }

/** The quick telephone directory: the front desk on its own photograph, six more numbers beneath. */
export function DialPad({ onDial }: { onDial: (id: string) => void }) {
  return (
    <section className="dial" id="directory" aria-labelledby="dial-title">
      <div className="head">
        <Words className="head__title" text="Quick dial" />
        <Reveal delay={0.15}><p className="head__line" id="dial-title">From the telephone in your room.</p></Reveal>
      </div>
      <Reveal className="book">
        <button type="button" className="book__front" onClick={() => onDial(front.id)} aria-label={`${front.name}, dial ${front.ext}`}>
          <img src="img/contact.jpg" alt="" loading="lazy" decoding="async" />
          <span><b>Front Desk</b><em>At any time</em></span>
          <strong>{front.ext}</strong>
        </button>
        <ul>
          {rest.map((item) => (
            <li key={item.id} data-id={item.id}>
              <button type="button" onClick={() => onDial(item.id)} aria-label={`${item.name}, dial ${item.ext}`}>
                <strong>{item.ext}</strong>
                <Glyph name={item.icon} size={30} />
                <b>{SHORT[item.id] ?? item.name.split(' / ')[0]}</b>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

/** One number, large enough to read while dialling, and the other ways to reach the same desk. */
export function DialSheet({ id, onClose, onRequest }: { id: string; onClose: () => void; onRequest: (id: RequestId, pick?: string) => void }) {
  const item: Extension = EXTENSIONS.find((entry) => entry.id === id) ?? EXTENSIONS[0]
  const [copied, setCopied] = useState(false)
  const copy = async () => { if (await copyText(item.ext)) setCopied(true) }
  return (
    <Sheet label={item.name} onClose={onClose} top>
      <div className="dsheet">
        <div className="dsheet__top">
        <Glyph name={item.icon} size={34} />
        <p className="dsheet__name">{item.name}</p>
        <div className="dsheet__num" aria-label={`Dial ${item.ext}`}>
          {item.ext.split('').map((digit, i) => <motion.span key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: EASE }}>{digit}</motion.span>)}
        </div>
        <p className="dsheet__how">Dial this on the telephone in your room.</p>
        </div>
        {item.request && (
          <button type="button" className="dsheet__main" onClick={() => onRequest(item.request!, item.id === 'duty' ? 'Speak to the Duty Manager' : undefined)}>
            <WhatsAppIcon size={19} />Message instead
          </button>
        )}
        <div className="dsheet__row">
          <a href={`tel:${HOTEL.phone}`}><Phone size={17} strokeWidth={1.5} aria-hidden="true" />Call the hotel</a>
          <button type="button" onClick={copy}>{copied ? <Check size={17} strokeWidth={1.6} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.5} aria-hidden="true" />}{copied ? 'Copied' : 'Copy number'}</button>
        </div>
      </div>
    </Sheet>
  )
}
