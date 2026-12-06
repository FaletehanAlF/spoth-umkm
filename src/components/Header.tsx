import { useEffect, useState } from 'react'
import { links } from '../content'
import { Icon } from './Icon'
import { Brand } from './Brand'
import { getRoute, goTo } from '../routes'

const navItems = [
  { label: 'Beranda', href: '/' },
  { label: 'Cara kerja', href: '/cara-kerja' },
  { label: 'Developer', href: '/pembuat-web' },
  { label: 'Artikel', href: '/artikel' },
  { label: 'Demo Aplikasi', href: '/demo' },
  { label: 'Pertanyaan Umum', href: '/pertanyaan-umum' },
  { label: 'Hubungi', href: '/kontak' },
]

function currentActive() {
  if (getRoute() !== 'home') return window.location.pathname.replace(/\/+$/, '') || '/'
  let active = '/'
  for (const item of navItems) {
    const id = item.href.split('#')[1]
    if (!id) continue
    if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 120) active = item.href
  }
  return active
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(currentActive)

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 12)
      setActive(currentActive())
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('popstate', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('popstate', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    setActive(href)
    goTo(href)
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="shell header-inner">
        <Brand />
        <nav className="site-nav" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <a
              key={item.href}
              className={active === item.href ? 'is-active' : undefined}
              href={item.href}
              aria-current={active === item.href ? 'true' : undefined}
              onClick={(event) => { event.preventDefault(); go(item.href) }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-cta" href={links.repo} target="_blank" rel="noreferrer">
            <Icon name="github" /> GitHub
          </a>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="menu-sidebar"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      <div className={`sidebar-backdrop${open ? ' is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div className={`sidebar${open ? ' is-open' : ''}`} id="menu-sidebar">
        <div className="sidebar-head">
          <Brand />
          <button
            type="button"
            className="sidebar-close"
            aria-label="Tutup menu"
            onClick={() => setOpen(false)}
          >
            <Icon name="close" />
          </button>
        </div>
        <nav className="sidebar-nav" aria-label="Navigasi seluler">
          {navItems.map((item) => (
            <a
              key={item.href}
              className={active === item.href ? 'is-active' : undefined}
              href={item.href}
              aria-current={active === item.href ? 'true' : undefined}
              onClick={(event) => { event.preventDefault(); go(item.href) }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="sidebar-cta" href={links.repo} target="_blank" rel="noreferrer">
          <Icon name="github" /> GitHub
        </a>
      </div>
    </header>
  )
}