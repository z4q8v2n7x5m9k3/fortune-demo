const easeInOutQuart = (t: number): number => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2)

let frame = 0

/** A slow, eased glide to an element. Scrolling itself is left entirely to the browser. */
export function glideTo(id: string, seconds = 1.7): void {
  const target = document.getElementById(id)
  if (!target) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.scrollIntoView({ block: 'start' })
    return
  }
  cancelAnimationFrame(frame)
  const from = window.scrollY
  const distance = target.getBoundingClientRect().top
  const started = performance.now()
  const stop = () => cancelAnimationFrame(frame)
  window.addEventListener('wheel', stop, { once: true, passive: true })
  window.addEventListener('touchstart', stop, { once: true, passive: true })
  const step = (now: number) => {
    const t = Math.min(1, (now - started) / (seconds * 1000))
    window.scrollTo(0, from + distance * easeInOutQuart(t))
    if (t < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
}
