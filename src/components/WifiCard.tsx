import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, RotateCw, Wifi } from 'lucide-react'
import { HOTEL } from '../data/hotel'
import { copyText } from '../hooks/copyText'
import { Logo, Ornament, Reveal, Words } from './ui'

/** A key card in a navy holder: turned over, it shows the room number and the password made from it. */
export function WifiCard({ room, onCopied }: { room: string | null; onCopied: () => void }) {
  const [turned, setTurned] = useState(false)
  const [roomNo, setRoomNo] = useState(room ?? '')
  const password = roomNo ? `${roomNo}${HOTEL.wifi.ending}` : ''
  const copy = async () => { if (await copyText(password)) onCopied() }

  return (
    <section className="wifi" id="wifi" aria-labelledby="wifi-title">
      <div className="head">
        <Ornament />
        <Words className="head__title" text="Stay connected" />
        <Reveal delay={0.15}><p className="head__line" id="wifi-title">Tap the card for your password.</p></Reveal>
      </div>

      <Reveal className="holder">
        <div className="key">
          <motion.div className="key__card" data-turned={turned} animate={{ rotateY: turned ? 180 : 0 }} transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}>
            <button type="button" className="key__face key__face--front" onClick={() => setTurned(true)} aria-hidden={turned} tabIndex={turned ? -1 : 0} aria-label="Turn the card over">
              <img className="key__photo" src="img/hero-corridor.jpg" alt="" loading="lazy" decoding="async" />
              <Logo />
              <span className="key__name">Guest Wi-Fi</span>
              <span className="key__line"><Wifi size={18} strokeWidth={1.5} aria-hidden="true" />Tap to connect</span>
            </button>

            <div className="key__face key__face--back" aria-hidden={!turned}>
              <div className="key__row">
                <label><span>Room number</span><input type="text" inputMode="numeric" maxLength={8} placeholder="304" value={roomNo} onChange={(event) => setRoomNo(event.target.value.replace(/[^\w-]/g, ''))} tabIndex={turned ? 0 : -1} /></label>
                <button type="button" className="key__turn" onClick={() => setTurned(false)} tabIndex={turned ? 0 : -1} aria-label="Turn the card back"><RotateCw size={17} strokeWidth={1.4} aria-hidden="true" /></button>
              </div>
              <p className="key__pass"><span>{HOTEL.wifi.sample ? 'Password (sample)' : 'Password'}</span><b>{password || 'Enter your room number'}</b><em>Room number + {HOTEL.wifi.ending}</em></p>
            </div>
          </motion.div>
        </div>
        <div className="holder__body">
          {turned
            ? <button type="button" className="holder__copy" onClick={copy} disabled={!password}><Copy size={17} strokeWidth={1.5} aria-hidden="true" />Copy password</button>
            : <p>Complimentary throughout the hotel</p>}
        </div>
      </Reveal>
    </section>
  )
}
