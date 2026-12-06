import type { IconName } from '../content'
import { links } from '../content'
import { goTo } from '../routes'
import { Icon } from './Icon'

const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: 'Menu',
    links: [
      { label: 'Beranda', href: '/' },
      { label: 'Cara kerja', href: '/cara-kerja' },
      { label: 'Artikel', href: '/artikel' },
      { label: 'Tentang', href: '/#tentang' },
      { label: 'Fitur', href: '/#fitur' },
      { label: 'Cerita', href: '/#testimoni' },
    ],
  },
  {
    title: 'Sumber daya',
    links: [
      { label: 'Rilis APK', href: links.release, external: true },
      { label: 'Unduh APK', href: links.apk, external: true },
      { label: 'Kode sumber', href: links.repo, external: true },
      { label: 'API backend', href: links.backend, external: true },
      { label: 'Laporan masalah', href: links.issues, external: true },
    ],
  },
  {
    title: 'Bantuan',
    links: [
      { label: 'Hubungi kami', href: '/kontak' },
      { label: 'Pertanyaan umum', href: '/pertanyaan-umum' },
      { label: 'WhatsApp', href: links.whatsapp, external: true },
      { label: 'Laporan masalah', href: links.issues, external: true },
    ],
  },
]

const socials: { label: string; icon: IconName; href: string }[] = [
  { label: 'LinkedIn', icon: 'linkedin', href: links.linkedin },
  { label: 'GitHub', icon: 'github', href: links.maker },
  { label: 'Instagram', icon: 'instagram', href: links.instagram },
  { label: 'WhatsApp', icon: 'whatsapp', href: links.whatsapp },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div className="footer-intro">
          <a
            className="footer-name"
            href="/"
            onClick={(event) => { event.preventDefault(); goTo('/') }}
          >
            spoth<span className="brand-dot">.</span>umkm
          </a>
          <p className="footer-description">
            Solusi penyewaan lapak usaha untuk UMKM. Cari tempat, pesan, dan bayar dalam satu aplikasi.
          </p>
          <div className="footer-socials">
            {socials.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
                <Icon name={item.icon} />
              </a>
            ))}
          </div>
        </div>
        <nav className="footer-columns" aria-label="Footer">
          {columns.map((col) => (
            <div key={col.title} className="footer-column">
              <p className="footer-column-title">{col.title}</p>
              <ul>
                {col.links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      onClick={item.external ? undefined : (event) => { event.preventDefault(); goTo(item.href) }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <nav className="footer-fold" aria-label="Footer">
          {columns.map((col) => (
            <details key={col.title}>
              <summary>
                <span>{col.title}</span>
                <Icon name="plus" />
              </summary>
              <ul>
                {col.links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      onClick={item.external ? undefined : (event) => { event.preventDefault(); goTo(item.href) }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
      </div>
      <div className="shell footer-legal">
        <p>© 2026 Spoth UMKM</p>
        <a href="/kontak" onClick={(event) => { event.preventDefault(); goTo('/kontak') }}>Hubungi kami</a>
      </div>
      <p className="footer-wordmark" aria-hidden="true">spoth.umkm</p>
    </footer>
  )
}