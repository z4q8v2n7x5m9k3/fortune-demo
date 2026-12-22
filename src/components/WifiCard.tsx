import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, RotateCw, Wifi } from 'lucide-react'
import { HOTEL } from '../data/hotel'
import { Logo, Ornament, Reveal, Words } from './ui'

/** A navy key card: tap to turn it over and read the Wi-Fi password. */
export function WifiCard({ room, onCopied }: { room: string | null; onCopied: () => void }) {
  const [turned, setTurned] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(HOTEL.wifi.password)
      onCopied()
    } catch {
      /* Older browsers and in-app browsers: copy through a hidden field instead. */
      const field = document.createElement('textarea')
      field.value = HOTEL.wifi.password
      field.setAttribute('readonly', '')
      field.style.cssText = 'position:fixed;opacity:0;top:0;left:0'
      document.body.appendChild(field)
      field.select()
      const done = document.execCommand('copy')
      field.remove()
      if (done) onCopied()
    }
  }

  return (
    <section className="wifi" id="wifi" aria-labelledby="wifi-title">
      <div className="head">
        <Ornament />
        <Words className="head__title" text="Stay connected" />
        <Reveal delay={0.15}><p className="head__line" id="wifi-title">Tap the card to turn it over.</p></Reveal>
      </div>

      <Reveal className="holder">
      <div className="key">
        <motion.div className="key__card" data-turned={turned} animate={{ rotateY: turned ? 180 : 0 }} transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}>
          <button type="button" className="key__face key__face--front" onClick={() => setTurned(true)} aria-hidden={turned} tabIndex={turned ? -1 : 0} aria-label="Show the Wi-Fi password">
            <span className="key__top"><Logo /><b><Wifi size={17} strokeWidth={1.4} aria-hidden="true" /></b></span>
            <span className="key__mid"><small>Guest</small><span className="key__big">Wi-Fi</span></span>
            <span className="key__foot"><span>Complimentary</span><span className="key__tap">Tap to reveal<RotateCw size={13} strokeWidth={1.5} aria-hidden="true" /></span></span>
          </button>

          <div className="key__face key__face--back" aria-hidden={!turned}>
            <dl>
              <div><dt>Network</dt><dd>{HOTEL.wifi.network}</dd></div>
              <div><dt>Password</dt><dd>{HOTEL.wifi.password}</dd></div>
            </dl>
            <div className="key__actions">
              <button type="button" className="key__copy" onClick={copy} tabIndex={turned ? 0 : -1}><Copy size={14} strokeWidth={1.5} aria-hidden="true" />Copy password</button>
              <button type="button" className="key__turn" onClick={() => setTurned(false)} tabIndex={turned ? 0 : -1} aria-label="Turn the card back"><RotateCw size={15} strokeWidth={1.5} aria-hidden="true" /></button>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="holder__body">
        <p>Complimentary for every guest</p>
        <button type="button" className="holder__copy" onClick={copy} aria-label="Copy the Wi-Fi password"><Copy size={15} strokeWidth={1.5} aria-hidden="true" />Copy password</button>
      </div>
      </Reveal>

    </section>
  )
}
