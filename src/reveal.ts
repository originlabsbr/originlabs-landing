// Scroll reveal shared by the page. Content starts hidden only while this module runs with motion
// allowed (html.reveal-on), so a failed script or reduced motion never leaves a section invisible.
// New [data-reveal] nodes (for example cards remounted after a language switch) are picked up too.

export type InitialState = 'instant' | 'now' | 'wait'

/** Decides what to do with an element from its box: show without transition, animate now, or wait. */
export function initialState(rect: { top: number; bottom: number }, viewportHeight: number): InitialState {
  if (rect.bottom <= 0) return 'instant'
  if (rect.top < viewportHeight) return 'now'
  return 'wait'
}

const SELECTOR = '[data-reveal]'

export function startReveal(): () => void {
  const root = document.documentElement
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const showAll = () => {
    root.classList.remove('reveal-on')
    document.querySelectorAll(SELECTOR).forEach((node) => node.classList.add('is-visible'))
  }
  if (reduced.matches || typeof IntersectionObserver !== 'function') {
    showAll()
    return () => {}
  }
  root.classList.add('reveal-on')

  const show = (node: Element, instant: boolean) => {
    if (instant) {
      node.classList.add('no-transition', 'is-visible')
      requestAnimationFrame(() => requestAnimationFrame(() => node.classList.remove('no-transition')))
    } else {
      requestAnimationFrame(() => node.classList.add('is-visible'))
    }
  }
  // threshold 0 and no negative rootMargin: any visible pixel reveals the element
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      show(entry.target, false)
      io.unobserve(entry.target)
    }
  }, { threshold: 0 })
  const track = (node: Element) => {
    if (node.classList.contains('is-visible')) return
    const state = initialState(node.getBoundingClientRect(), innerHeight)
    if (state === 'wait') io.observe(node)
    else show(node, state === 'instant')
  }
  document.querySelectorAll(SELECTOR).forEach(track)

  const mo = new MutationObserver((records) => {
    for (const record of records) {
      record.addedNodes.forEach((added) => {
        if (!(added instanceof Element)) return
        if (added.matches(SELECTOR)) track(added)
        added.querySelectorAll(SELECTOR).forEach(track)
      })
    }
  })
  mo.observe(document.body, { childList: true, subtree: true })

  const onReducedChange = () => { if (reduced.matches) showAll() }
  reduced.addEventListener('change', onReducedChange)
  addEventListener('beforeprint', showAll)
  return () => {
    io.disconnect()
    mo.disconnect()
    reduced.removeEventListener('change', onReducedChange)
    removeEventListener('beforeprint', showAll)
  }
}
