import { links } from '../content'
import { Icon } from './Icon'
import { Reveal } from '../effects'
import { LottieBox } from './LottieBox'
import type { IconName } from '../content'
import { scrollToTarget } from '../smoothScroll'

const tenantSteps: { icon: IconName; title: string; detail: string; note: string }[] = [
  {
    icon: 'search',
    title: 'Cari lapak yang cocok',
    detail: 'Cari berdasarkan kata kunci, kategori, kecamatan, rentang harga, dan durasi sewa. Hasilnya bisa diurutkan.',
    note: 'Paket mingguan atau bulanan',
  },
  {
    icon: 'calendar',
    title: 'Cek jadwal dan biaya',
    detail: 'Lihat foto, alamat, peta, harga, dan tanggal yang sudah terpakai. Aplikasi menolak pesanan yang bentrok dengan jadwal aktif.',
    note: 'Jadwal dicek otomatis',
  },
  {
    icon: 'wallet',
    title: 'Pesan dan bayar',
    detail: 'Pratinjau biaya muncul sebelum pesanan dikirim. Pembayaran diproses lewat Midtrans Snap.',
    note: 'Biaya admin Rp2.000',
  },
  {
    icon: 'qr',
    title: 'Tunjukkan E-Pass',
    detail: 'Setelah pesanan lunas, kode booking dan QR terbit otomatis. Bukti sewa tersimpan di riwayat, dan chat dengan pemilik tetap bisa dibuka.',
    note: 'QR siap tunjuk',
  },
]

const ownerSteps: { icon: IconName; title: string; detail: string; note: string }[] = [
  {
    icon: 'users',
    title: 'Daftarkan lapak',
    detail: 'Tambah tempat beserta satu sampai enam foto, kategori, alamat, kecamatan, dan titik peta.',
    note: 'Profil lapak lengkap',
  },
  {
    icon: 'calendar',
    title: 'Atur paket harga',
    detail: 'Tentukan paket mingguan dan atau bulanan. Jadwal yang sudah dipesan otomatis tertutup untuk tanggal bentrok.',
    note: 'Harga tetap milik pemilik',
  },
  {
    icon: 'shield',
    title: 'Pantau pesanan',
    detail: 'Dashboard menampilkan jumlah tempat, pesanan menunggu, pesanan lunas, pendapatan, dan grafik enam bulan terakhir. Notifikasi pesanan baru muncul di ikon lonceng.',
    note: 'Semua dalam satu layar',
  },
  {
    icon: 'chat',
    title: 'Balas penyewa',
    detail: 'Chat penyewa tersimpan. Kontak bisa diblokir dan riwayat percakapan bisa dibersihkan bila perlu.',
    note: 'Riwayat tetap tersimpan',
  },
]

function StepList({ steps }: { steps: typeof tenantSteps }) {
  return (
    <div className="step-list">
      {steps.map((step, index) => (
        <div className="step-slot" key={step.title}>
          <article className="step-card">
            <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="step-icon"><Icon name={step.icon} /></span>
            <div className="step-copy">
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
              <span className="step-note">{step.note}</span>
            </div>
          </article>
        </div>
      ))}
    </div>
  )
}

export function HowItWorks() {
  return (
    <div className="how-page">
      <div className="how-content">
        <section className="how-hero">
          <div className="shell how-hero-inner">
            <Reveal>
              <p className="section-label">Cara kerja Spoth UMKM</p>
              <h1>Dari cari lapak sampai pegang E-Pass, semua lewat satu aplikasi.</h1>
              <p className="how-hero-text">
                Penyewa mencari tempat dan menyelesaikan pembayaran. Pemilik lapak mengelola tempat, harga, dan pesanan yang masuk.
              </p>
              <div className="hero-actions how-actions">
                <button className="button button-outline" type="button" onClick={() => scrollToTarget('#penyewa', { offset: -88 })}>Mulai dari langkah 1</button>
              </div>
              <div className="how-jump" aria-label="Pilih alur">
                <button type="button" onClick={() => scrollToTarget('#penyewa', { offset: -88 })}><Icon name="search" /> Alur penyewa</button>
                <button type="button" onClick={() => scrollToTarget('#pemilik', { offset: -88 })}><Icon name="users" /> Alur pemilik</button>
                <button type="button" onClick={() => scrollToTarget('#aturan', { offset: -88 })}><Icon name="shield" /> Aturan sewa</button>
              </div>
            </Reveal>
            <Reveal className="how-hero-art" delay={120}>
              <LottieBox src="/working.lottie" className="how-animation" label="Animasi proses kerja Spoth UMKM" />
            </Reveal>
          </div>
        </section>

        <section className="section how-section" id="penyewa">
          <div className="shell">
            <Reveal className="section-head" direction="left">
              <p className="section-label">Untuk penyewa</p>
              <h2>Empat langkah sampai lapak siap dipakai.</h2>
            </Reveal>
            <StepList steps={tenantSteps} />
          </div>
        </section>

        <section className="section how-section how-owner" id="pemilik">
          <div className="shell">
            <Reveal className="section-head" direction="left">
              <p className="section-label">Untuk pemilik lapak</p>
              <h2>Dari pasang lapak sampai pesanan lunas.</h2>
            </Reveal>
            <StepList steps={ownerSteps} />
          </div>
        </section>

        <section className="section how-faq" id="aturan">
          <div className="shell">
            <Reveal className="section-head" direction="left">
              <p className="section-label">Aturan singkat</p>
              <h2>Yang perlu diketahui sebelum memesan.</h2>
            </Reveal>
            <div className="faq-grid">
              <div className="faq-item"><strong>Maksimal sewa</strong><p>Satu pesanan maksimal 3 minggu atau 6 bulan. Satu minggu sama dengan 7 hari, satu bulan sama dengan 30 hari. Tanggal awal dan akhir ikut dihitung.</p></div>
              <div className="faq-item"><strong>Biaya admin</strong><p>Rp2.000 per pesanan. Harga sewa tetap menjadi milik pemilik lapak tanpa potongan tersembunyi.</p></div>
              <div className="faq-item"><strong>Pemasangan APK</strong><p>Android 7.0 atau lebih baru. Karena belum di Play Store, Android akan meminta izin sumber tidak diketahui saat memasang APK.</p></div>
              <div className="faq-item"><strong>Bahasa aplikasi</strong><p>Bisa diganti antara Indonesia dan Inggris tanpa login ulang. Notifikasi pesanan datang realtime.</p></div>
            </div>
            <div className="how-cta">
              <p>Siap mencari lapak untuk usaha Anda?</p>
              <a className="cta-download" href={links.apk} download><Icon name="download" /> Unduh APK</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
