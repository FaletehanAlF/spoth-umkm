import LogoLoop from './LogoLoop'

const partners = [
  { src: '/logos/depok.webp', ariaLabel: 'Pemerintah Kota Depok', href: 'https://www.depok.go.id' },
  { src: '/logos/jawa-barat.webp', ariaLabel: 'Pemerintah Provinsi Jawa Barat', href: 'https://www.jabarprov.go.id' },
  { src: '/logos/taruna-bhakti.webp', ariaLabel: 'SMK Taruna Bhakti' },
  { src: '/logos/umkm-indonesia.webp', ariaLabel: 'Kementerian Koperasi dan UKM Republik Indonesia', href: 'https://kemenkopukm.go.id/' },
  { src: '/logos/midtrans.svg', ariaLabel: 'Midtrans', href: 'https://midtrans.com' },
  { src: '/logos/spoth.webp', ariaLabel: 'Spoth UMKM', href: '/cara-kerja' },
]

export function TrustedBy() {
  return (
    <section className="trusted" aria-label="Telah dipercaya oleh">
      <div className="shell trusted-inner">
        <p className="trusted-title">Telah dipercaya oleh</p>
        <LogoLoop logos={partners} speed={60} logoHeight={54} gap={64} ariaLabel="Logo lembaga dan komunitas" />
      </div>
    </section>
  )
}
