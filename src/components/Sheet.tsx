import { useEffect, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLockScroll } from '../hooks/useLockScroll'

/** A sheet that rises from the bottom edge over a dark veil. */
export function Sheet({ label, onClose, top = false, children }: { label: string; onClose: () => void; top?: boolean; children: ReactNode }) {
  useLockScroll(true)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div className={`panel${top ? ' panel--top' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <button type="button" className="panel__veil" onClick={onClose} aria-label="Close" tabIndex={-1} />
      <motion.div className="panel__sheet slip" role="dialog" aria-modal="true" aria-label={label} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 240, damping: 30 }}>
        <span className="slip__grip" aria-hidden="true" />
        <button type="button" className="slip__close" onClick={onClose} aria-label="Close"><X size={18} strokeWidth={1.5} aria-hidden="true" /></button>
        {children}
      </motion.div>
    </motion.div>
  )
}
