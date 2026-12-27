import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Around } from './components/Around'
import { Concierge } from './components/Concierge'
import { RequestSheet } from './components/RequestSheet'
import { Entry } from './components/Entry'
import { Services } from './components/Services'
import { Fab } from './components/Fab'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Loader } from './components/Loader'
import { Menu } from './components/Menu'
import { DialPad, DialSheet } from './components/DialPad'
import { GuidePage } from './components/GuidePage'
import { Tables } from './components/Tables'
import { Welcome } from './components/Welcome'
import { LetterSheet } from './components/LetterSheet'
import { Promises } from './components/Promises'
import { Stay } from './components/Stay'
import { WifiCard } from './components/WifiCard'
import type { GuideId } from './data/guide'
import { SHOW_DEMO_SCREEN, type RequestId } from './data/hotel'
import { glideTo } from './hooks/useSmoothScroll'

/** Room number from the QR link, e.g. ?room=304 */
function readRoom(): string | null {
  const room = new URLSearchParams(window.location.search).get('room')
  return room?.replace(/[^\w-]/g, '').slice(0, 8) || null
}

export default function App() {
  const [room] = useState(readRoom)
  const [entered, setEntered] = useState(!SHOW_DEMO_SCREEN)
  const [loading, setLoading] = useState(true)
  const [menu, setMenu] = useState(false)
  const [dial, setDial] = useState<string | null>(null)
  const [guide, setGuide] = useState<GuideId | null>(null)
  const [letter, setLetter] = useState(false)
  const closeLetter = useCallback(() => setLetter(false), [])
  const [toast, setToast] = useState(false)
  const [request, setRequest] = useState<{ id: RequestId; pick?: string } | null>(null)
  const openRequest = useCallback((id: RequestId, pick?: string) => setRequest({ id, pick }), [])
  const closeRequest = useCallback(() => setRequest(null), [])

  useEffect(() => {
    if (!entered) return
    const timer = setTimeout(() => setLoading(false), 2300)
    return () => clearTimeout(timer)
  }, [entered])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(false), 1800)
    return () => clearTimeout(timer)
  }, [toast])

  const closeMenu = useCallback(() => setMenu(false), [])
  const closeGuide = useCallback(() => setGuide(null), [])
  const closeDial = useCallback(() => setDial(null), [])

  /** Close the menu first, then glide: the scroll lock has to lift before the page can move. */
  const fromMenu = (target: string) => {
    setMenu(false)
    setTimeout(() => glideTo(target, 1.4), 520)
  }

  return (
    <>
      <AnimatePresence>{!entered && <Entry key="entry" onEnter={() => setEntered(true)} />}</AnimatePresence>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      <div className="shell">
        <Header onMenu={() => setMenu(true)} ready={!loading} />
        <Hero ready={!loading} />
        <main className="sheet">
          <Welcome onRead={() => setLetter(true)} />
          <Services onRequest={openRequest} onDine={() => glideTo('tables', 1.4)} />
          <DialPad onDial={setDial} />
          <Stay onOpen={setGuide} />
          <Tables />
          <Promises />
          <WifiCard room={room} onCopied={() => setToast(true)} />
          <Around onRequest={openRequest} />
          <Concierge room={room} />
        </main>
        <Footer room={room} />
      </div>

      <AnimatePresence>{menu && <Menu key="menu" room={room} onClose={closeMenu} onGo={fromMenu} />}</AnimatePresence>
      <AnimatePresence>{guide && <GuidePage key="guide" start={guide} front={!request && !dial} onClose={closeGuide} onRequest={openRequest} onDial={setDial} />}</AnimatePresence>
      <AnimatePresence>{letter && <LetterSheet key="letter" onClose={closeLetter} />}</AnimatePresence>
      <AnimatePresence>{dial && <DialSheet key="dial" id={dial} onClose={closeDial} onRequest={(id, pick) => { setDial(null); openRequest(id, pick) }} />}</AnimatePresence>

      <AnimatePresence>{request && <RequestSheet key={request.id} id={request.id} pick={request.pick} room={room} onClose={closeRequest} />}</AnimatePresence>

      <Fab visible={!loading && !menu && !guide && !letter && !dial && !request} onRequest={openRequest} onGo={(target) => setTimeout(() => glideTo(target, 1.4), 350)} />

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
