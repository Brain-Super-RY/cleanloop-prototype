# CleanLoop — Prototipe Web Interaktif Responsif

Prototipe web interaktif 16 layar untuk **Proyek UAS Interaksi Manusia dan Komputer (IMK)** — Program Studi S1 Informatika, Fakultas Ilmu Komputer, Universitas Singaperbangsa Karawang (UNSIKA).

- **Dosen Pengampu:** Carudin, M.Kom.
- **Topik:** Aplikasi jemput-antar laundry kiloan dan satuan berbasis Web Responsif untuk mahasiswa kos sekitar UNSIKA Karawang.
- **Fokus UX & Aksesibilitas:** 16 layar responsif (`S01`–`S16`), 5-Stage Laundry Route Tracker, Nota Digital Permanen, Recovery Error (validasi login, kupon, timeout QRIS), serta sistem **Dual Theme** (**Light Warm Oat** dan **Dark Warm Forest Charcoal**) yang memenuhi rasio kontras WCAG AA/AAA.

## Stack Teknologi

- React 19
- Vite 6
- Tailwind CSS v4 (CSS Custom Properties `--cl-*`)
- Lucide React Icons (`Plus Jakarta Sans` & `JetBrains Mono`)

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk memeriksa build produksi:

```bash
npm run build
npm run preview
```

## Parameter URL & Mode Demo

- `?screen=S01` sampai `?screen=S16` untuk membuka layar tertentu secara langsung.
- `?theme=light` atau `?theme=dark` untuk membuka aplikasi pada tema pilihan.
- Gunakan tombol **Mode demo** di kanan bawah untuk berpindah layar utama, menguji banner pengingat mingguan, atau mereset data demo.
