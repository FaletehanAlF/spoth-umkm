import { links } from '../content'
import { goTo } from '../routes'
import { Reveal } from '../effects'
import { FaqList } from './FaqList'
import type { FaqItem } from './FaqList'
import { Icon } from './Icon'

const faqItems: FaqItem[] = [
  {
    question: 'Apa itu Spoth UMKM?',
    answer:
      'Spoth UMKM adalah aplikasi penyewaan tempat berjualan di Kota Depok. Pemilik tempat memasang lapaknya, penyewa mencari lalu memesan sesuai kebutuhan.',
  },
  {
    question: 'Bagaimana cara menyewa lapak?',
    answer:
      'Cari lapak berdasarkan kata kunci, kategori, kecamatan, dan harga. Pilih jadwal yang tersedia, periksa pratinjau biaya, lalu kirim pesanan dan selesaikan pembayaran.',
  },
  {
    question: 'Berapa biaya admin yang dikenakan?',
    answer:
      'Biaya admin Rp2.000 per pesanan. Harga sewa tetap menjadi milik pemilik lapak tanpa potongan tersembunyi.',
  },
  {
    question: 'Kapan E-Pass terbit?',
    answer:
      'Kode booking dan QR E-Pass muncul otomatis setelah pembayaran lunas. Tunjukkan QR tersebut saat datang ke lapak.',
  },
  {
    question: 'Berapa lama maksimal sewa?',
    answer:
      'Satu pesanan maksimal 3 minggu atau 6 bulan. Satu minggu dihitung 7 hari dan satu bulan 30 hari, dengan tanggal awal dan akhir ikut dihitung.',
  },
  {
    question: 'Apakah pemilik bisa mengatur harga?',
    answer:
      'Pemilik dapat menentukan paket mingguan dan bulanan, mengelola foto lapak, serta melihat pesanan yang masuk di dashboard.',
  },
  {
    question: 'Apakah bahasa aplikasi bisa diganti?',
    answer:
      'Bahasa bisa diganti antara Indonesia dan Inggris tanpa login ulang. Notifikasi pesanan datang realtime.',
  },
  {
    question: 'Bagaimana jika pesanan bentrok dengan jadwal aktif?',
    answer:
      'Pesanan yang bentrok dengan jadwal aktif ditolak otomatis oleh aplikasi, jadi pemilik tidak perlu memeriksanya satu per satu.',
  },
  {
    question: 'Apakah aplikasi bisa dipakai di semua HP Android?',
    answer:
      'Spoth UMKM berjalan di Android 7.0 atau lebih baru. Karena belum tersedia di Play Store, Android akan meminta izin sumber tidak diketahui saat memasang APK.',
  },
  {
    question: 'Bagaimana cara menghubungi tim Spoth UMKM?',
    answer:
      'Kirim pesan lewat halaman Hubungi, atau langsung ke WhatsApp 081219010664. Laporan masalah juga bisa dikirim lewat tautan laporan di footer.',
  },
]

export function FaqPage() {
  return (
    <div className="faqpage">
      <section className="faqpage-hero">
        <div className="shell">
          <Reveal>
            <p className="section-label">Pertanyaan umum</p>
            <h1>Pertanyaan yang sering ditanyakan.</h1>
            <p className="faqpage-hero-text">
              Jawaban singkat seputar penyewaan lapak, pembayaran, dan pengelolaan tempat di Spoth UMKM.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="faqpage-body">
        <div className="shell faqpage-grid">
          <Reveal className="faqpage-list">
            <FaqList items={faqItems} />
          </Reveal>

          <Reveal className="faqpage-aside" direction="right" delay={120}>
            <p className="section-label">Belum menemukan jawaban?</p>
            <h2>Tim kami siap membantu.</h2>
            <p>Kirim pertanyaan Anda lewat formulir atau hubungi kami langsung di WhatsApp.</p>
            <div className="faqpage-actions">
              <a
                className="button button-accent"
                href="/kontak"
                onClick={(event) => { event.preventDefault(); goTo('/kontak') }}
              >
                <Icon name="chat" /> Hubungi kami
              </a>
              <a className="button button-outline" href={links.whatsapp} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" /> WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}