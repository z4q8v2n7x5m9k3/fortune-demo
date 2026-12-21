import { AlarmClock, CarFront, ConciergeBell, HandPlatter, Shirt, Sparkles, Stethoscope, UtensilsCrossed, type LucideIcon } from 'lucide-react'
import { REQUESTS, type RequestId } from '../data/hotel'
import { BrandIcon } from './ui'

const FALLBACK: Record<RequestId, LucideIcon> = {
  housekeeping: Sparkles, dining: HandPlatter, table: UtensilsCrossed, laundry: Shirt,
  wake: AlarmClock, cab: CarFront, doctor: Stethoscope, chat: ConciergeBell,
}

/** The hotel's own icon when its file exists, a line icon until then. */
export function ServiceIcon({ id, size = 26 }: { id: RequestId; size?: number }) {
  const Icon = FALLBACK[id]
  return <BrandIcon name={REQUESTS[id].icon} size={size + 12}><Icon size={size} strokeWidth={1.1} aria-hidden="true" /></BrandIcon>
}
