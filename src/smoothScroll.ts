import Lenis from 'lenis'

let instance: Lenis | null = null

type ScrollTarget = string | number | HTMLElement
type ScrollOptions = { immediate?: boolean; offset?: number }

export function startSmoothScroll() {
  if (instance) return instance
  instance = new Lenis({
    autoRaf: true,
    anchors: true,
    duration: 1.05,
    smoothWheel: true,
    respectReducedMotion: true,
  })
  return instance
}

export function stopSmoothScroll() {
  instance?.destroy()
  instance = null
}

export function scrollToTarget(target: ScrollTarget, options: ScrollOptions = {}) {
  if (instance) {
    instance.scrollTo(target, options)
    return
  }
  if (typeof target === 'number') {
    window.scrollTo(0, target)
  } else if (typeof target === 'string') {
    document.querySelector(target)?.scrollIntoView()
  } else {
    target.scrollIntoView()
  }
}
