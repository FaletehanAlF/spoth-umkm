# Spoth UMKM Landing Page

Landing page promosi aplikasi Android Spoth UMKM. Dibangun dengan React, TypeScript, dan Vite.

## Menjalankan

```bash
npm install
npm run dev
```

Perintah lain:

```bash
npm run build
npm run lint
npm run preview
```

## Struktur

```text
src/
├── components/
│   ├── About.tsx
│   ├── Brand.tsx
│   ├── Contact.tsx
│   ├── Features.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   ├── Icon.tsx
│   ├── Lanyard.tsx
│   ├── LoadingScreen.tsx
│   ├── LogoLoop.tsx
│   ├── MakerPage.tsx
│   ├── NotFound.tsx
│   ├── SpecularButton.tsx
│   ├── Stats.tsx
│   ├── Testimonials.tsx
│   └── TrustedBy.tsx
├── content.ts
├── effects.tsx
├── index.css
├── main.tsx
├── routes.ts
├── smoothScroll.ts
└── App.tsx
```

`content.ts` menyimpan semua teks dan tautan. `effects.tsx` berisi animasi ringan. `components/` berisi bagian halaman. `index.css` memuat seluruh gaya.

## Isi halaman

Beranda dengan tiga tampilan aplikasi bergaya 3D, logo loop Telah dipercaya oleh yang menampilkan nama saat hover, statistik UMKM, tentang dan visi misi, fitur berdasarkan peran, cerita penyewa dan pemilik dengan dua baris marquee berlawanan arah, form kontak, serta footer penuh lebar dengan latar putih, teks hitam, dan wordmark oranye. Halaman tambahan: `/cara-kerja` berisi alur penyewa dan pemilik dengan kartu yang menumpuk saat di-scroll, `/pembuat-web` berisi kartu identitas 3D bergaya lanyard yang bisa digeser dan dibalik; rute lain menampilkan halaman 404 dengan animasi Diky Wardhani dari LottieFiles.

Seluruh latar halaman memakai `#ffffff`. Oranye dari logo hanya dipakai sebagai aksen pada teks, tombol, ikon, dan garis. Konten muncul bertahap dari sisi kiri atau kanan saat di-scroll, mengikuti pola Animated Content dari React Bits.

Tombol unduh di hero memakai SpecularButton dari React Bits dan mengarah langsung ke `spoth-umkm-1.0.0.apk` pada rilis GitHub v1.0.0. Tombol GitHub di navbar mengarah ke repositori frontend dan dibuka di tab baru. Seluruh perpindahan dan anchor memakai Lenis agar scroll halus. Loading screen menampilkan logo, nama, dan progress bar tanpa animasi SVG.

Form kontak mengirim ke Formspree `https://formspree.io/f/xnpvqqrw`. Nama dan pesan minimal 5 karakter. Email diperiksa formatnya, termasuk domain dan TLD. Notifikasi berhasil muncul setelah pengiriman selesai.

## Tautan

- APK: https://github.com/FaletehanAlF/Spoth-UMKM-Frontend/releases/download/v1.0.0/spoth-umkm-1.0.0.apk
- Rilis: https://github.com/FaletehanAlF/Spoth-UMKM-Frontend/releases/latest
- Kode sumber: https://github.com/FaletehanAlF/Spoth-UMKM-Frontend
- Laporan masalah: https://github.com/FaletehanAlF/Spoth-UMKM-Frontend/issues/new

## Catatan konten

Angka UMKM dan aturan sewa diambil dari dokumentasi aplikasi. Nama pada kartu cerita adalah contoh identitas untuk mengilustrasikan dokumentasi proyek, bukan testimoni orang tertentu.

Logo aplikasi dan font Montserrat disimpan di folder `public` agar halaman tidak bergantung pada permintaan ke layanan luar saat memuat. Logo Telah dipercaya oleh disimpan sebagai WebP di `public/logos`. Lambang Kota Depok dan Jawa Barat berasal dari Wikimedia Commons berstatus domain publik; logo UMKM berasal dari situs Kemenkop UKM; logo bertanda Tb berasal dari aset mitra CationGate. Rute SPA memerlukan fallback ke `index.html` pada hosting statis.
