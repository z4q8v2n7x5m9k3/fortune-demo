import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ConciergeBell, Phone, Wifi } from 'lucide-react'
import { HOTEL, REQUESTS, SERVICE_ORDER, type RequestId } from '../data/hotel'
import { ServiceIcon } from './serviceIcons'
import { Sheet } from './Sheet'
import { BrandIcon, EASE, WhatsAppIcon } from './ui'

interface Props {
  visible: boolean
  onRequest: (id: RequestId) => void
  onWifi: () => void
}

/** The bell in the corner opens every service in one sheet. */
export function Fab({ visible, onRequest, onWifi }: Props) {
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const [past, setPast] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setPast(y > window.innerHeight * 0.45))
  const shown = visible && past && !open

  useEffect(() => {
    if (!visible) setOpen(false)
  }, [visible])

  const pick = (id: RequestId) => {
    setOpen(false)
    onRequest(id)
  }
  const services = SERVICE_ORDER.filter((id) => id !== 'chat')

  return (
    <>
      <motion.div className="fab" initial={false} animate={{ scale: shown ? 1 : 0, opacity: shown ? 1 : 0 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }} style={{ pointerEvents: shown ? 'auto' : 'none' }}>
        <button type="button" className="fab__btn" onClick={() => setOpen(true)} aria-label="Open guest services">
          <span className="fab__ring" aria-hidden="true" />
          <span className="fab__label">Concierge</span><span className="fab__glyph"><BrandIcon name="bell" size={36}><ConciergeBell size={24} strokeWidth={1.3} aria-hidden="true" /></BrandIcon></span>
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <Sheet key="bell" label="Guest services" onClose={() => setOpen(false)}>
            <header className="bell__head">
              <img src="img/services.jpg" alt="" />
              <small>Guest services</small>
              <h2>How can we help?</h2>
            </header>
            <ul className="bell__grid">
              {services.map((id, i) => (
                <motion.li key={id} initial={{ opacity: 0, y: 18, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 + i * 0.045, ease: EASE }}>
                  <button type="button" onClick={() => pick(id)}>
                    <span className="bell__medal"><ServiceIcon id={id} size={24} /></span>
                    <b>{REQUESTS[id].title}</b>
                  </button>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0, y: 18, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 + services.length * 0.045, ease: EASE }}>
                <button type="button" onClick={() => { setOpen(false); onWifi() }}>
                  <span className="bell__medal"><BrandIcon name="wifi" size={36}><Wifi size={24} strokeWidth={1.1} aria-hidden="true" /></BrandIcon></span>
                  <b>Wi-Fi password</b>
                </button>
              </motion.li>
            </ul>
            <motion.div className="bell__reach" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5, ease: EASE }}>
              <button type="button" onClick={() => pick('chat')}><span><WhatsAppIcon size={19} /></span>Message us</button>
              <a href={`tel:${HOTEL.phone}`}><span><Phone size={17} strokeWidth={1.5} aria-hidden="true" /></span>Call reception</a>
            </motion.div>
          </Sheet>
        )}
      </AnimatePresence>
    </>
  )
}
