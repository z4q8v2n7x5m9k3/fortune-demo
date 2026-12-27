import type { ReactNode } from 'react'

/**
 * The app's own icon set, drawn on one 32 px grid. The main line takes the text colour;
 * one detail in each icon (class "a") is drawn in copper.
 */
const SHAPES = {
  key: <><circle cx="11" cy="11" r="6" /><path d="m15.4 15.4 10.6 10.6M22.4 22.4l-3 3M26 26l-2.6 2.6" /><circle className="a" cx="11" cy="11" r="2" /></>,
  cloche: <><path d="M5 22a11 11 0 0 1 22 0ZM3.5 25.5h25" /><circle className="a" cx="16" cy="8.4" r="2" /><path className="a" d="M9.5 19a7 7 0 0 1 4-4.6" /></>,
  bed: <><path d="M4 26V8M28 26v-6a4 4 0 0 0-4-4H4M4 22h24" /><path className="a" d="M7.500 16v-2.500a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2V16" /></>,
  shirt: <><path d="M11.500 5 4 9.500l2.500 5.500L9.500 13.500V27h13V13.500l3 1.500L28 9.500 20.500 5c-1 2-2.500 3-4.500 3s-3.500-1-4.500-3Z" /><path className="a" d="M16 12.500v.1M16 17v.1M16 21.500v.1" strokeWidth="2" /></>,
  wifi: <><path d="M4 13a17 17 0 0 1 24 0M8 17.500a11.300 11.300 0 0 1 16 0" /><path className="a" d="M12 21.800a5.700 5.700 0 0 1 8 0M16 26v.1" /></>,
  car: <><path d="M4 21v-4l3-1.500L9.500 9h13l2.500 6.500 3 1.500v4a1.500 1.500 0 0 1-1.500 1.500h-21A1.500 1.500 0 0 1 4 21ZM7 15.500h18M7 22.500V25M25 22.500V25" /><path className="a" d="M8.500 19h2.500M21 19h2.500" /></>,
  medical: <><path d="M8 5H6v7a6 6 0 0 0 12 0V5h-2M12 18v3a6 6 0 0 0 12 0v-3" /><circle className="a" cx="24" cy="15" r="3" /></>,
  visitor: <><circle cx="12" cy="10.500" r="4.500" /><path d="M3.500 26.500a8.500 8.500 0 0 1 17 0" /><path className="a" d="M20.500 6.500a4.500 4.500 0 0 1 0 8M24 19.500a8.500 8.500 0 0 1 4.500 7" /></>,
  tie: <><path d="M10.500 5.500 5 10.500v17h22v-17l-5.500-5L16 18.500 10.500 5.500ZM16 18.500v9" /><path className="a" d="m13.200 6 2.800 1.900L18.800 6v4.200L16 8.300l-2.800 1.900V6Z" /><path className="a" d="M20 20.500h3.500" /></>,
  id: <><rect x="4" y="7" width="24" height="18" rx="2.500" /><circle cx="11.500" cy="14" r="2.500" /><path d="M7.500 21a4 4 0 0 1 8 0" /><path className="a" d="M19 13h5.500M19 17h5.500M19 21h3" /></>,
  bag: <><path d="M7 11h18l1.500 16h-21L7 11Z" /><path d="M11.500 14V9.500a4.500 4.500 0 0 1 9 0V14" /><path className="a" d="M12 21.500h8" /></>,
  safe: <><rect x="4.500" y="6" width="23" height="19" rx="2.500" /><path d="M8 25v2.500M24 25v2.500" /><circle className="a" cx="16" cy="15.500" r="4.500" /><path className="a" d="M16 11v2M16 18v2M11.500 15.500h2M18.500 15.500h2" /></>,
  smoke: <><path d="M4 20h17v4H4zM24.500 20v4M28 20v4" /><path className="a" d="M24.500 16.500c0-3-4-2.500-4-5.500 0-2 1.500-3 1.500-3M28 16.500c0-2-.8-3.200-2-4" /><path d="m5 6 22 22" /></>,
  moon: <><path d="M26 19.500A11 11 0 0 1 12.500 6 11 11 0 1 0 26 19.500Z" /><path className="a" d="M19.500 6.500h5l-5 6h5" /></>,
  lamp: <><path d="M11 5h10l4 11H7l4-11ZM16 16v10M10.500 27h11" /><path className="a" d="M21.500 16v4.500" /></>,
  door: <><path d="M7.500 27.500V6a1.500 1.500 0 0 1 1.500-1.500h14A1.500 1.500 0 0 1 24.500 6v21.500M4 27.500h24" /><circle className="a" cx="16" cy="11" r="1.600" /><path className="a" d="M20.500 16v4" /></>,
  shield: <><path d="M16 4 6 7.500V15c0 6.500 4.200 10.800 10 13 5.800-2.200 10-6.500 10-13V7.500L16 4Z" /><path className="a" d="m11.500 15.800 3.200 3.200 5.800-6.200" /></>,
  flame: <><path d="M16 4c1 5 8 7.500 8 15a8 8 0 0 1-16 0c0-3.500 2-5 3-7.500 1.500.8 2.300 2 2.500 3.500C15.500 12.500 16.500 8.500 16 4Z" /><path className="a" d="M16 27a3.800 3.800 0 0 1-3.800-3.800c0-2.200 2.300-2.900 3.800-5.200 1.500 2.300 3.800 3 3.800 5.200A3.800 3.800 0 0 1 16 27Z" /></>,
  plug: <><path d="M9 11.500h14V16a7 7 0 0 1-14 0v-4.500ZM16 23v5" /><path className="a" d="M12.500 11.500V5M19.500 11.500V5" /></>,
  leaf: <><path d="M6 25C4.500 13.500 12 6 27 5.500 27.500 20 19.500 27 9 24.500" /><path className="a" d="M4.500 28c3-7 8-11.500 14.500-14.500" /></>,
  bowl: <><path d="M4 15.500h24a12 12 0 0 1-7.500 10.500v1.500h-9V26A12 12 0 0 1 4 15.500Z" /><path className="a" d="m13 12.500 12-9M18 12.500l10-6" /></>,
  cup: <><path d="M5.500 13h17v6.500a6.500 6.500 0 0 1-6.500 6.500h-4a6.500 6.500 0 0 1-6.500-6.500V13ZM22.500 15H25a3 3 0 0 1 0 6.500h-2.800M4 29h20" /><path className="a" d="M11 9.500c0-2 1.500-2 1.500-4.500M16 9.500c0-2 1.500-2 1.500-4.500" /></>,
  oven: <><path d="M10 6.500h12M11 6.500C5.500 11 4 15.500 5.500 20.500 6.500 24 8.500 26 10 27h12c1.500-1 3.500-3 4.500-6.500 1.500-5 0-9.500-5.500-14" /><path className="a" d="M16 13c.5 2.500 3.500 3.500 3.500 6.800a3.500 3.500 0 0 1-7 0c0-2.800 2.800-3.800 3.500-6.800Z" /></>,
  glass: <><path d="M5.500 7h21L16 18.500 5.500 7ZM16 18.500V27M10.500 27.500h11" /><path className="a" d="M9.800 11.500h12.400M20 7l4-4" /></>,
} satisfies Record<string, ReactNode>

export type GlyphName = keyof typeof SHAPES

export function Glyph({ name, size = 28 }: { name: GlyphName; size?: number }) {
  return <svg className="glyph" viewBox="0 0 32 32" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{SHAPES[name]}</svg>
}
