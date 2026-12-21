import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Around } from './components/Around'
import { Concierge } from './components/Concierge'
import { Feedback } from './components/Feedback'
import { RequestSheet } from './components/RequestSheet'
import { DiningMenu } from './components/DiningMenu'
import { Entry } from './components/Entry'
import { MenuBanner } from './components/MenuBanner'
import { Services } from './components/Services'
import { Fab } from './components/Fab'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Loader } from './components/Loader'
import { Menu } from './components/Menu'
import { Panel } from './components/Panel'
import { Promises } from './components/Promises'
import { Stay } from './components/Stay'
import { Story } from './components/Story'
import { WifiCard } from './components/WifiCard'
import { SECTIONS, type RequestId, type SectionId } from './data/hotel'
import { glideTo } from './hooks/useSmoothScroll'

/** Room number from the QR link, e.g. ?room=304 */
function readRoom(): string | null {
  const room = new URLSearchParams(window.location.search).get('room')
  return room?.replace(/[^\w-]/g, '').slice(0, 8) || null
}

export default function App() {
  const [room] = useState(readRoom)
  const [entered, setEntered] = useState(false)
  const [loading, setLoading] = useState(true)
  const [menu, setMenu] = useState(false)
  const [panel, setPanel] = useState<SectionId | null>(null)
  const [toast, setToast] = useState(false)
  const [request, setRequest] = useState<{ id: RequestId; pick?: string } | null>(null)
  const openRequest = useCallback((id: RequestId, pick?: string) => setRequest({ id, pick }), [])
  const closeRequest = useCallback(() => setRequest(null), [])

  useEffect(() => {
    if (!entered) return
    const timer = setTimeout(() => setLoading(false), 2300)
    return () => clearTimeout(timer)
  }, [entered])

  /** A link ending in #menu opens the dining menu directly. */
  useEffect(() => {
    if (!entered) return
    const check = () => { if (window.location.hash === '#menu') setRequest({ id: 'dining' }) }
    const timer = setTimeout(check, 2500)
    window.addEventListener('hashchange', check)
    return () => { clearTimeout(timer); window.removeEventListener('hashchange', check) }
  }, [entered])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(false), 1800)
    return () => clearTimeout(timer)
  }, [toast])

  const closeMenu = useCallback(() => setMenu(false), [])
  const closePanel = useCallback(() => setPanel(null), [])

  /** Close the menu first, then glide: the scroll lock has to lift before the page can move. */
  const fromMenu = (id: SectionId | 'story') => {
    setMenu(false)
    const target = id === 'story' ? 'story' : id === 'information' ? 'wifi' : 'stay'
    setTimeout(() => glideTo(target, 1.4), 520)
    if (target === 'stay') setTimeout(() => setPanel(id as SectionId), 2000)
  }

  const section = SECTIONS.find((item) => item.id === panel)

  return (
    <>
      <AnimatePresence>{!entered && <Entry key="entry" onEnter={() => setEntered(true)} />}</AnimatePresence>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      <div className="shell">
        <Header onMenu={() => setMenu(true)} ready={!loading} />
        <Hero ready={!loading} room={room} />
        <main className="sheet">
          <Story />
          <Services onRequest={openRequest} />
          <MenuBanner onOpen={() => openRequest('dining')} />
          <Stay onOpen={setPanel} />
          <Promises />
          <WifiCard room={room} onCopied={() => setToast(true)} />
          <Around onRequest={openRequest} />
          <Feedback room={room} />
          <Concierge room={room} />
        </main>
        <Footer room={room} />
      </div>

      <AnimatePresence>{menu && <Menu key="menu" room={room} onClose={closeMenu} onAbout={() => fromMenu('story')} onDining={() => { setMenu(false); setTimeout(() => openRequest('dining'), 520) }} onSection={fromMenu} />}</AnimatePresence>
      <AnimatePresence>{section && <Panel key={section.id} section={section} room={room} onClose={closePanel} onRequest={openRequest} />}</AnimatePresence>

      <AnimatePresence>{request && request.id === 'dining' && <DiningMenu key="dining-menu" room={room} onClose={closeRequest} />}</AnimatePresence>
      <AnimatePresence>{request && request.id !== 'dining' && <RequestSheet key={request.id} id={request.id} pick={request.pick} room={room} onClose={closeRequest} />}</AnimatePresence>

      <Fab visible={!loading && !menu && !panel && !request} onRequest={openRequest} onWifi={() => setTimeout(() => glideTo('wifi', 1.4), 350)} />

      <AnimatePresence>
        {toast && (
          <motion.p key="toast" className="toast" role="status" initial={{ opacity: 0, y: 12, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 12, x: '-50%' }}>
            Password copied
          </motion.p>
        )}
      </AnimatePresence>
    </>
  )
}
