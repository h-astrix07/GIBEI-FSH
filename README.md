# GIBEI FSH UIN Jakarta — Prototipe Landing Page

Prototipe UI/UX tahap awal untuk website profil **Galeri Investasi Bursa Efek Indonesia (GIBEI) Fakultas Syariah dan Hukum UIN Syarif Hidayatullah Jakarta**.

> **Status Prototipe:** Proyek ini merupakan prototipe antarmuka dan struktur konten awal untuk diskusi internal pengurus. Konten yang berstatus `DRAFT` (seperti visi-misi generik, struktur divisi awal, dan catatan mitra `IKISI`) bukan publikasi resmi universitas/fakultas sampai diverifikasi dan diubah statusnya menjadi `APPROVED`.

---

## 1. Tech Stack & Karakteristik

- **React 19 + TypeScript + Vite + Tailwind CSS v4**
- **Lucide React** + aset **SVG** kustom
- **ExcelJS** (`scripts/sync-content.mjs`) untuk sinkronisasi Excel ke JSON saat build
- **100% Frontend Statis** (tanpa database, tanpa backend, tanpa login, tanpa API saham live)
- **Portabel & Siap Vercel** (`vercel.json` dan hasil build statis di `dist/`)

---

## 2. Struktur Folder Proyek

```text
gibei-fsh-website/
├── content/
│   └── content-manager.xlsx       # Pusat pengelolaan teks, angka, FAQ, kontak, dan aset
├── docs/
│   └── Website Brief & Content Prototype - GIBEI FSH UIN Jakarta.pdf
├── public/
│   └── assets/
│       ├── brand/                 # Logo GIBEI & ilustrasi hero
│       ├── gallery/               # Foto dokumentasi kegiatan (placeholder SVG siap diganti)
│       ├── partners/              # Slot logo GIBEI, BEI/IDX, OJK, KSEI, IDClear, IKISI
│       └── team/                  # Foto Direktur Utama & visual divisi
├── scripts/
│   ├── create-workbook.mjs        # Generator ulang template content-manager.xlsx
│   └── sync-content.mjs           # Pembaca Excel -> src/generated/content.json + validasi
├── src/
│   ├── components/                # Komponen UI modular per section
│   ├── data/
│   │   ├── fallbackContent.ts     # Data fallback aman jika workbook belum tersedia/lengkap
│   │   └── useSiteContent.ts      # Loader konten dari JSON hasil sinkronisasi
│   ├── generated/
│   │   └── content.json           # Hasil build sinkronisasi Excel (otomatis diperbarui)
│   ├── types/
│   │   └── content.ts             # Definisi tipe TypeScript
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## 3. Cara Mengedit Konten Melalui Excel

Seluruh teks utama, angka sorotan, daftar program, galeri, struktur divisi, mitra, FAQ, kontak, dan jalur gambar dikelola melalui file:

`content/content-manager.xlsx`

Workbook memiliki **12 sheet**:
1. `PETUNJUK` — Ringkasan aturan pengisian untuk pengurus.
2. `GLOBAL` — Nama situs, notice prototipe, SEO title & meta description, deskripsi footer, copyright.
3. `HERO` — Badge, headline utama, subheadline, label tombol CTA, dan keterangan ilustrasi.
4. `ABOUT` — Deskripsi organisasi, peran literasi, visi, misi, dan nilai organisasi.
5. `HIGHLIGHTS` — Kartu angka pencapaian (gunakan `—` jika data resmi belum ada).
6. `PROGRAMS` — Daftar program unggulan, tag audiens, deskripsi, dan poin detail (pisahkan dengan `|`).
7. `GALLERY` — Judul, kategori, caption, deskripsi, tanggal, dan `asset_key`.
8. `LEADERSHIP` — 1 baris `DIRECTOR` (Direktur Utama) dan baris-baris `DIVISION` di bawahnya.
9. `PARTNERS` — Dipisahkan berdasarkan `group_type`: `ECOSYSTEM` (GIBEI, BEI/IDX, OJK, KSEI, IDClear) dan `SECURITIES_OR_PARTNER` (IKISI).
10. `FAQ` — Pertanyaan dan jawaban seputar GIBEI FSH.
11. `CONTACT` — WhatsApp, Instagram, TikTok, LinkedIn, Email, dan Lokasi Galeri. Kosongkan kolom `url` jika akun/nomor resmi belum aktif agar tidak tampil sebagai tautan palsu.
12. `ASSETS` — Pemetaan `asset_key` ke jalur file di dalam `public/assets/`.

### Arti Kolom `status`
Setiap baris konten memiliki dropdown `status`:
- **`DRAFT`** — Ditampilkan pada website dengan penanda kecil *Draft* sebagai tanda konten belum final.
- **`APPROVED`** — Ditampilkan sebagai konten terverifikasi tanpa penanda draft.
- **`HIDDEN`** — Tidak ditampilkan sama sekali di website (disaring saat `sync-content`).

---

## 4. Cara Mengganti Logo & Foto Aset

1. Siapkan gambar baru (disarankan format `.webp` atau `.avif` untuk foto, dan `.svg` atau `.png` resolusi tinggi untuk logo).
2. Letakkan file pada folder yang sesuai di `public/assets/`:
   - Logo utama: `public/assets/brand/`
   - Logo mitra: `public/assets/partners/`
   - Foto dokumentasi: `public/assets/gallery/`
   - Foto pengurus: `public/assets/team/`
3. Buka `content/content-manager.xlsx` pada sheet **`ASSETS`**, lalu ubah:
   - `file_path` → contoh `/assets/gallery/seminar-2026.webp`
   - `is_placeholder` → ubah menjadi `FALSE`
   - `status` → ubah menjadi `APPROVED` jika sudah final
4. Jalankan `npm run sync-content` (atau `npm run build`).

---

## 5. Menjalankan & Menguji Website Secara Lokal

Pastikan **Node.js** (disarankan v20+) sudah terpasang.

```bash
# 1. Pasang dependensi
npm install

# 2. Sinkronkan Excel ke src/generated/content.json
npm run sync-content

# 3. Jalankan server pengembangan lokal
npm run dev

# 4. Uji sinkronisasi, pemeriksaan TypeScript, dan build produksi
npm run build

# 5. Pratinjau hasil build produksi secara lokal
npm run preview
```

> **Catatan:** Jangan jalankan `npm run sync-content` saat file `content-manager.xlsx` sedang terkunci oleh proses lain jika ada masalah izin baca di Windows; cukup simpan (`Ctrl+S`) file Excel terlebih dahulu.

---

## 6. Deployment ke Vercel & Hosting Lain

### Opsi A: Deployment ke Vercel (Direkomendasikan untuk Prototipe)
Proyek sudah dilengkapi `vercel.json` dan script `build` yang otomatis menjalankan `npm run sync-content && tsc --noEmit && vite build`:

1. Push repository ini ke GitHub / GitLab / Bitbucket (pastikan `content/content-manager.xlsx` dan `src/generated/content.json` ikut ter-commit).
2. Buka dashboard [Vercel](https://vercel.com), pilih **Add New Project**, lalu import repository ini.
3. Vercel otomatis mendeteksi preset **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Klik **Deploy**. Setiap kali Anda mengedit `content/content-manager.xlsx` lalu commit & push, Vercel akan otomatis menjalankan sinkronisasi Excel dan membangun ulang website.

### Opsi B: Pindah ke Hosting Statis Lain (Netlify, Cloudflare Pages, cPanel, GitHub Pages)
Karena hasil build (`dist/`) sepenuhnya statis tanpa backend atau database:
1. Jalankan `npm run build` di komputer lokal.
2. Unggah seluruh isi folder `dist/` ke layanan hosting pilihan Anda, atau hubungkan repository dengan build command `npm run build` dan publish directory `dist`.
