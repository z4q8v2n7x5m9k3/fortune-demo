import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HOTEL } from '../data/hotel'

export const EASE = [0.22, 0.7, 0.2, 1] as const
export const EASE_IO = [0.76, 0, 0.24, 1] as const

/** The Fortune logo with the hotel's name beneath it. Always sits on a light plate. */
export function Logo({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  return (
    <span className={`logo logo--${size}`}>
      <img src="img/fortune.png" alt={HOTEL.brand} width={720} height={195} />
      <span className="logo__name">{HOTEL.name.replace(' ', ' · ')}</span>
    </span>
  )
}

/** Copper hairline with a diamond: opens every section. */
export function Ornament() {
  return (
    <span className="ornament" aria-hidden="true">
      <i /><b /><b className="ornament__big" /><b /><i />
    </span>
  )
}

/** A heading whose words rise out of a mask, one after another. */
export function Words({ text, className, as: Tag = 'h2', delay = 0, play, italicFrom }: { text: string; className?: string; as?: 'h1' | 'h2' | 'p'; delay?: number; play?: boolean; italicFrom?: number }) {
  const words = text.split(' ')
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => {
        const motionProps = play === undefined
          ? { whileInView: { y: 0 }, viewport: { once: true, margin: '-40px' } }
          : { animate: play ? { y: 0 } : undefined }
        return (
          <span className="w" key={i} aria-hidden="true">
            <motion.span className={italicFrom !== undefined && i >= italicFrom ? 'w__em' : undefined} initial={{ y: '112%' }} {...motionProps} transition={{ duration: 1.15, delay: delay + i * 0.07, ease: EASE }}>
              {word}
            </motion.span>
          </span>
        )
      })}
    </Tag>
  )
}

/** Fades and lifts a block when it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 1, delay, ease: EASE }}>
      {children}
    </motion.div>
  )
}

/** White pill with a travelling sheen; its round arrow floods the button when pressed. */
export function PillButton({ children, onClick, href }: { children: ReactNode; onClick?: () => void; href?: string }) {
  const inner = (
    <>
      <span className="pill__flood" aria-hidden="true" />
      <span className="pill__label">{children}</span>
      <span className="pill__icon" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.5} /></span>
    </>
  )
  if (href) {
    const external = href.startsWith('http')
    return <a className="pill" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
  }
  return <button type="button" className="pill" onClick={onClick}>{inner}</button>
}

/** The WhatsApp mark, for links that open a WhatsApp chat. */
export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg className="wa" viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

/**
 * Shows the hotel's own icon from public/img/icons/<name>.png when that file exists,
 * tinted to the surrounding text colour; otherwise shows the fallback line icon.
 */
/** Icon files that exist in public/img/icons; others go straight to the fallback. */
const OWN_ICONS = new Set(['alarm', 'bed', 'bell', 'clock', 'dine', 'doctor', 'shirt', 'sparkle', 'tray', 'wifi'])

export function BrandIcon({ name, size, children }: { name: string; size: number; children: ReactNode }) {
  const [custom, setCustom] = useState(false)
  const src = `img/icons/${name}.png`
  useEffect(() => {
    if (!OWN_ICONS.has(name)) return
    const probe = new Image()
    probe.onload = () => setCustom(true)
    probe.src = src
  }, [src, name])
  if (!custom) return <>{children}</>
  return <span className="bicon" aria-hidden="true" style={{ width: size, height: size, WebkitMaskImage: `url(${src})`, maskImage: `url(${src})` }} />
}
