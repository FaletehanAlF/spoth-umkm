import { useState } from 'react'
import { features } from '../content'
import type { Role } from '../content'
import { Icon } from './Icon'
import { Reveal } from '../effects'

const tabs: { id: Role; label: string }[] = [
  { id: 'tenant', label: 'Penyewa' },
  { id: 'owner', label: 'Pemilik lapak' },
]

export function Features() {
  const [active, setActive] = useState<Role>('tenant')
  const shown = features.filter((feature) => feature.role === active)

  return (
    <section className="section section-features" id="fitur">
      <div className="shell">
        <Reveal className="section-head" direction="left">
          <p className="section-label">Fitur utama</p>
          <h2>Satu aplikasi dari cari lapak sampai bayar.</h2>
          <p>Fitur yang dipakai penyewa dan pemilik, diambil dari dokumentasi Spoth UMKM.</p>
        </Reveal>
        <div className="role-tabs" role="tablist" aria-label="Fitur berdasarkan peran">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              className={active === tab.id ? 'is-active' : ''}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="feature-grid" role="tabpanel">
          {shown.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 70} direction={index % 2 === 0 ? 'left' : 'right'}>
              <div className="feature-item">
                <span className="feature-icon"><Icon name={feature.icon} /></span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
