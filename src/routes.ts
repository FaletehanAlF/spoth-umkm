import { scrollToTarget } from './smoothScroll'

export type Route = 'home' | 'how-it-works' | 'maker' | 'contact' | 'blog' | 'demo' | 'faq' | 'article' | 'server-error' | 'not-found'

export function getRoute(): Route {
  const path = window.location.pathname.replace(/\/+$/, '')
  if (path === '' || path === '/') return 'home'
  if (path === '/cara-kerja') return 'how-it-works'
  if (path === '/pembuat-web') return 'maker'
  if (path === '/kontak') return 'contact'
  if (path === '/artikel') return 'blog'
  if (path === '/demo') return 'demo'
  if (path === '/pertanyaan-umum') return 'faq'
  if (path.startsWith('/artikel/')) return 'article'
  if (path === '/500') return 'server-error'
  return 'not-found'
}

export function getArticleSlug() {
  return window.location.pathname.replace(/\/+$/, '').split('/')[2] ?? ''
}

export function navigate(path: string) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function goTo(href: string) {
  const [path, hash] = href.split('#')
  const target = path || '/'
  const url = `${target}${hash ? `#${hash}` : ''}`
  if (getRoute() === 'home' && target === '/') {
    window.history.pushState({}, '', url)
    if (hash) scrollToTarget(`#${hash}`, { offset: -88 })
    return
  }
  navigate(url)
}