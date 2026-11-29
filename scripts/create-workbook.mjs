import fs from 'node:fs';
import path from 'node:path';
import ExcelJS from 'exceljs';

const ROOT_DIR = process.cwd();
const OUTPUT_PATH = path.join(ROOT_DIR, 'content', 'content-manager.xlsx');

function styleSheet(sheet, columns, rows, statusColKey = 'status') {
  sheet.columns = columns;
  sheet.views = [{ state: 'frozen', ySplit: 1 }];

  const headerRow = sheet.getRow(1);
  headerRow.height = 28;
  headerRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 11, name: 'Calibri' };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF7A0000' } };
    cell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
    cell.border = {
      top: { style: 'thin', color: { argb: 'FF5A0000' } },
      bottom: { style: 'medium', color: { argb: 'FF5A0000' } },
      left: { style: 'thin', color: { argb: 'FF991B1B' } },
      right: { style: 'thin', color: { argb: 'FF991B1B' } },
    };
  });

  rows.forEach((rowData, idx) => {
    const row = sheet.addRow(rowData);
    row.alignment = { vertical: 'top', wrapText: true };
    row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
      cell.font = { size: 10.5, name: 'Calibri', color: { argb: 'FF1E293B' } };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: idx % 2 === 0 ? 'FFFFFFFF' : 'FFF8FAFC' },
      };
      cell.border = {
        top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        right: { style: 'thin', color: { argb: 'FFE2E8F0' } },
      };

      const colDef = columns[colNumber - 1];
      if (colDef && colDef.key === statusColKey) {
        cell.dataValidation = {
          type: 'list',
          allowBlank: false,
          formulae: ['"DRAFT,APPROVED,HIDDEN"'],
        };
        cell.alignment = { vertical: 'top', horizontal: 'center' };
      }
    });
  });

  // Add status dropdown for extra blank rows (up to 50) so editors can add new items easily
  if (statusColKey) {
    const statusIdx = columns.findIndex((c) => c.key === statusColKey);
    if (statusIdx !== -1) {
      const colLetter = sheet.getColumn(statusIdx + 1).letter;
      for (let r = rows.length + 2; r <= Math.max(rows.length + 20, 40); r += 1) {
        sheet.getCell(`${colLetter}${r}`).dataValidation = {
          type: 'list',
          allowBlank: true,
          formulae: ['"DRAFT,APPROVED,HIDDEN"'],
        };
      }
    }
  }
}

async function main() {
  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'GIBEI FSH UIN Jakarta Prototype';
  workbook.created = new Date();

  // 1. PETUNJUK
  const petunjukSheet = workbook.addWorksheet('PETUNJUK', {
    properties: { tabColor: { argb: 'FF7A0000' } },
  });
  styleSheet(
    petunjukSheet,
    [
      { header: 'bagian', key: 'bagian', width: 28 },
      { header: 'penjelasan', key: 'penjelasan', width: 78 },
      { header: 'contoh_atau_aturan', key: 'contoh', width: 42 },
    ],
    [
      {
        bagian: 'Tujuan Workbook',
        penjelasan:
          'File Excel ini adalah pusat pengelolaan seluruh teks, angka sorotan, program, galeri, struktur divisi, mitra, FAQ, kontak, dan jalur aset gambar untuk website GIBEI FSH UIN Jakarta.',
        contoh: 'Edit langsung kolom nilai/teks tanpa mengubah kode React.',
      },
      {
        bagian: 'Aturan Kolom status',
        penjelasan:
          'Setiap baris konten memiliki kolom status: DRAFT (tampil dengan penanda belum final), APPROVED (tampil sebagai konten siap/terverifikasi tanpa label draft), HIDDEN (disembunyikan dari website).',
        contoh: 'Pilih dari dropdown: DRAFT | APPROVED | HIDDEN',
      },
      {
        bagian: 'Cara Update ke Website',
        penjelasan:
          'Setelah mengedit dan menyimpan file content/content-manager.xlsx, jalankan perintah sinkronisasi agar file src/generated/content.json diperbarui sebelum build/preview.',
        contoh: 'npm run sync-content lalu npm run build',
      },
      {
        bagian: 'Mengubah Gambar / Logo',
        penjelasan:
          'Simpan gambar baru (.webp, .avif, .png, atau .svg) ke folder public/assets/ sesuai kategori (brand, partners, gallery, team), lalu perbarui kolom file_path dan is_placeholder (FALSE) pada sheet ASSETS.',
        contoh: '/assets/gallery/seminar-2026.webp',
      },
      {
        bagian: 'Angka Statistik & Kontak',
        penjelasan:
          'Jangan mengisi angka perkiraan atau nomor WhatsApp fiktif. Gunakan tanda "—" pada HIGHLIGHTS jika data resmi belum ada, dan kosongkan kolom url pada CONTACT jika tautan belum aktif.',
        contoh: 'url WhatsApp resmi: https://wa.me/62812xxxxxxx',
      },
      {
        bagian: 'Catatan Prototipe',
        penjelasan:
          'Visi-misi, struktur pengurus, dan mitra seperti IKISI pada versi awal ini masih berstatus DRAFT dan wajib dikonfirmasi sebelum publikasi resmi atas nama fakultas/universitas.',
        contoh: 'Ubah status menjadi APPROVED setelah disahkan.',
      },
    ],
    ''
  );

  // 2. GLOBAL
  const globalSheet = workbook.addWorksheet('GLOBAL');
  styleSheet(
    globalSheet,
    [
      { header: 'key', key: 'key', width: 24 },
      { header: 'value', key: 'value', width: 68 },
      { header: 'status', key: 'status', width: 14 },
      { header: 'notes', key: 'notes', width: 38 },
    ],
    [
      { key: 'site_name', value: 'GIBEI FSH UIN Jakarta', status: 'DRAFT', notes: 'Nama utama di header & title' },
      { key: 'short_name', value: 'GIBEI FSH', status: 'DRAFT', notes: 'Nama singkat di logo navbar' },
      { key: 'institution_name', value: 'Fakultas Syariah dan Hukum — UIN Syarif Hidayatullah Jakarta', status: 'APPROVED', notes: 'Identitas institusi' },
      { key: 'tagline', value: 'Ruang Edukasi & Literasi Pasar Modal Mahasiswa', status: 'DRAFT', notes: 'Tagline ringkas' },
      { key: 'prototype_notice', value: 'Prototipe UI/UX Tahap Awal — Konten masih bersifat generik/draft dan menunggu verifikasi resmi pengurus.', status: 'DRAFT', notes: 'Banner informasi prototipe (ubah ke HIDDEN jika sudah resmi)' },
      { key: 'seo_title', value: 'GIBEI FSH UIN Jakarta — Galeri Investasi Bursa Efek Indonesia (Prototipe)', status: 'DRAFT', notes: 'Judul tab browser & SEO' },
      { key: 'seo_description', value: 'Prototipe landing page Galeri Investasi Bursa Efek Indonesia (GIBEI) Fakultas Syariah dan Hukum UIN Syarif Hidayatullah Jakarta.', status: 'DRAFT', notes: 'Meta description SEO' },
      { key: 'footer_description', value: 'Wadah edukasi, literasi, dan pengembangan wawasan pasar modal bagi mahasiswa Fakultas Syariah dan Hukum serta sivitas akademika UIN Syarif Hidayatullah Jakarta.', status: 'DRAFT', notes: 'Deskripsi singkat di footer' },
      { key: 'copyright_text', value: '© 2026 GIBEI FSH UIN Jakarta (Prototipe UI/UX). Konten dikelola melalui Excel.', status: 'DRAFT', notes: 'Teks copyright bawah' },
      { key: 'nav_cta_label', value: 'Hubungi Kami', status: 'APPROVED', notes: 'Tombol CTA utama di navbar' },
    ]
  );

  // 3. HERO
  const heroSheet = workbook.addWorksheet('HERO');
  styleSheet(
    heroSheet,
    [
      { header: 'key', key: 'key', width: 24 },
      { header: 'value', key: 'value', width: 68 },
      { header: 'status', key: 'status', width: 14 },
      { header: 'notes', key: 'notes', width: 38 },
    ],
    [
      { key: 'badge_text', value: 'Prototipe Profil • Edukasi Pasar Modal Mahasiswa', status: 'DRAFT', notes: 'Label kecil di atas headline' },
      { key: 'headline', value: 'Pasar Modal Bukan Hanya untuk Anak Ekonomi.', status: 'DRAFT', notes: 'Headline utama hero (dapat diedit kating)' },
      { key: 'subheadline', value: 'Kenali pasar modal, bangun wawasan finansial, dan temukan ruang untuk berkembang bersama GIBEI FSH UIN Jakarta.', status: 'DRAFT', notes: 'Kalimat pengantar di bawah headline' },
      { key: 'primary_cta_label', value: 'Jelajahi Program', status: 'APPROVED', notes: 'Tombol utama hero' },
      { key: 'primary_cta_target', value: '#programs', status: 'APPROVED', notes: 'Target section tombol utama' },
      { key: 'secondary_cta_label', value: 'Kenali GIBEI', status: 'APPROVED', notes: 'Tombol kedua hero' },
      { key: 'secondary_cta_target', value: '#about', status: 'APPROVED', notes: 'Target section tombol kedua' },
      { key: 'recruit_cta_label', value: 'Minat Gabung / Tanya Pengurus', status: 'DRAFT', notes: 'Aksi cepat rekrutmen mahasiswa' },
      { key: 'partner_cta_label', value: 'Ajukan Kolaborasi', status: 'DRAFT', notes: 'Aksi cepat mitra eksternal' },
      { key: 'visual_caption', value: 'Grafik dekoratif literasi pasar modal — bukan data harga saham riil.', status: 'APPROVED', notes: 'Keterangan transparansi grafik hero' },
    ]
  );

  // 4. ABOUT
  const aboutSheet = workbook.addWorksheet('ABOUT');
  styleSheet(
    aboutSheet,
    [
      { header: 'key', key: 'key', width: 18 },
      { header: 'category', key: 'category', width: 14 },
      { header: 'title', key: 'title', width: 30 },
      { header: 'content', key: 'content', width: 62 },
      { header: 'order', key: 'order', width: 8 },
      { header: 'status', key: 'status', width: 14 },
      { header: 'notes', key: 'notes', width: 34 },
    ],
    [
      {
        key: 'description',
        category: 'overview',
        title: 'Mengenal GIBEI FSH UIN Jakarta',
        content:
          'Galeri Investasi Bursa Efek Indonesia (GIBEI) Fakultas Syariah dan Hukum UIN Syarif Hidayatullah Jakarta merupakan ruang belajar dan organisasi kemahasiswaan yang berfokus pada pengenalan, literasi, serta kajian pasar modal yang terbuka bagi seluruh mahasiswa, termasuk mahasiswa non-ekonomi.',
        order: 1,
        status: 'DRAFT',
        notes: 'Deskripsi organisasi generik — silakan disesuaikan pengurus.',
      },
      {
        key: 'literacy_role',
        category: 'literacy',
        title: 'Peran dalam Literasi Pasar Modal',
        content:
          'Menjadi jembatan antara dunia akademik kampus dan ekosistem pasar modal melalui edukasi yang rasional, beretika, mudah dipahami pemula, serta kolaboratif bersama pembicara, mitra, dan komunitas mahasiswa.',
        order: 2,
        status: 'DRAFT',
        notes: 'Peran edukasi di lingkungan kampus.',
      },
      {
        key: 'vision',
        category: 'vision',
        title: 'Visi (Draft Generik)',
        content:
          'Mewujudkan generasi mahasiswa Fakultas Syariah dan Hukum UIN Jakarta yang melek literasi keuangan, kritis terhadap dinamika pasar modal, serta berintegritas dalam praktik ekonomi dan hukum modern.',
        order: 3,
        status: 'DRAFT',
        notes: 'Draft generik — jangan dianggap visi resmi UIN sebelum diverifikasi.',
      },
      {
        key: 'mission_1',
        category: 'mission',
        title: 'Edukasi Inklusif untuk Pemula',
        content:
          'Menyelenggarakan pelatihan pasar modal yang ramah bagi mahasiswa dari beragam latar belakang jurusan, khususnya non-ekonomi.',
        order: 4,
        status: 'DRAFT',
        notes: 'Poin misi 1 (draft).',
      },
      {
        key: 'mission_2',
        category: 'mission',
        title: 'Kajian Etis & Perspektif Syariah',
        content:
          'Mendorong diskusi dan pemahaman pasar modal syariah yang selaras dengan nilai keilmuan di Fakultas Syariah dan Hukum.',
        order: 5,
        status: 'DRAFT',
        notes: 'Poin misi 2 (draft).',
      },
      {
        key: 'mission_3',
        category: 'mission',
        title: 'Kolaborasi & Ekosistem Aktif',
        content:
          'Membangun jejaring kemitraan untuk seminar, kompetisi pasar modal, riset mahasiswa, dan kegiatan edukasi berkelanjutan.',
        order: 6,
        status: 'DRAFT',
        notes: 'Poin misi 3 (draft).',
      },
      {
        key: 'value_1',
        category: 'value',
        title: 'Inklusif',
        content: 'Terbuka untuk mahasiswa pemula maupun yang ingin memperdalam analisis.',
        order: 7,
        status: 'DRAFT',
        notes: 'Nilai organisasi 1.',
      },
      {
        key: 'value_2',
        category: 'value',
        title: 'Rasional & Terukur',
        content: 'Mengutamakan literasi dan pemahaman risiko, bukan janji keuntungan instan.',
        order: 8,
        status: 'DRAFT',
        notes: 'Nilai organisasi 2.',
      },
      {
        key: 'value_3',
        category: 'value',
        title: 'Kolaboratif',
        content: 'Siap bersinergi dengan organisasi kampus, akademisi, dan mitra eksternal.',
        order: 9,
        status: 'DRAFT',
        notes: 'Nilai organisasi 3.',
      },
    ]
  );

  // 5. HIGHLIGHTS
  const highlightsSheet = workbook.addWorksheet('HIGHLIGHTS');
  styleSheet(
    highlightsSheet,
    [
      { header: 'id', key: 'id', width: 16 },
      { header: 'label', key: 'label', width: 28 },
      { header: 'value', key: 'value', width: 16 },
      { header: 'unit_note', key: 'unit_note', width: 22 },
      { header: 'description', key: 'description', width: 48 },
      { header: 'order', key: 'order', width: 8 },
      { header: 'status', key: 'status', width: 14 },
      { header: 'notes', key: 'notes', width: 34 },
    ],
    [
      {
        id: 'hl-members',
        label: 'Jumlah Anggota Aktif',
        value: '—',
        unit_note: 'Data akan diperbarui',
        description: 'Total anggota terdaftar GIBEI FSH pada periode berjalan.',
        order: 1,
        status: 'DRAFT',
        notes: 'Ganti "—" dengan angka resmi setelah data pengurus tersedia.',
      },
      {
        id: 'hl-events',
        label: 'Kegiatan & Seminar',
        value: '—',
        unit_note: 'Data akan diperbarui',
        description: 'Jumlah agenda seminar, diskusi publik, dan workshop terlaksana.',
        order: 2,
        status: 'DRAFT',
        notes: 'Ganti "—" dengan angka terverifikasi.',
      },
      {
        id: 'hl-spm',
        label: 'Sekolah Pasar Modal',
        value: '—',
        unit_note: 'Data akan diperbarui',
        description: 'Penyelenggaraan kelas edukasi dasar pasar modal bagi mahasiswa.',
        order: 3,
        status: 'DRAFT',
        notes: 'Ganti "—" dengan jumlah batch SPM terlaksana.',
      },
      {
        id: 'hl-participants',
        label: 'Peserta Edukasi',
        value: '—',
        unit_note: 'Data akan diperbarui',
        description: 'Mahasiswa dan peserta umum yang pernah mengikuti sesi literasi.',
        order: 4,
        status: 'DRAFT',
        notes: 'Ganti "—" dengan total peserta terverifikasi.',
      },
    ]
  );

  // 6. PROGRAMS
  const programsSheet = workbook.addWorksheet('PROGRAMS');
  styleSheet(
    programsSheet,
    [
      { header: 'id', key: 'id', width: 16 },
      { header: 'title', key: 'title', width: 26 },
      { header: 'short_summary', key: 'short_summary', width: 42 },
      { header: 'description', key: 'description', width: 56 },
      { header: 'icon_name', key: 'icon_name', width: 16 },
      { header: 'audience_tag', key: 'audience_tag', width: 26 },
      { header: 'cta_label', key: 'cta_label', width: 20 },
      { header: 'detail_points', key: 'detail_points', width: 58 },
      { header: 'order', key: 'order', width: 8 },
      { header: 'status', key: 'status', width: 14 },
      { header: 'notes', key: 'notes', width: 32 },
    ],
    [
      {
        id: 'prog-spm',
        title: 'Sekolah Pasar Modal',
        short_summary: 'Kelas pengenalan pasar modal dari nol untuk mahasiswa pemula.',
        description:
          'Program edukasi berjenjang yang membahas dasar-dasar pasar modal Indonesia, cara kerja instrumen investasi, pemahaman risiko, hingga praktik awal secara terarah bagi pemula.',
        icon_name: 'GraduationCap',
        audience_tag: 'Ramah Pemula & Non-Ekonomi',
        cta_label: 'Lihat Detail Program',
        detail_points:
          'Pengenalan konsep dasar saham, reksa dana, dan obligasi secara sederhana.|Pemahaman manajemen risiko dan psikologi investasi rasional.|Panduan administratif pengenalan akun belajar pasar modal sesuai ketentuan resmi.',
        order: 1,
        status: 'DRAFT',
        notes: 'Pisahkan poin detail dengan tanda | (pipe).',
      },
      {
        id: 'prog-klinik',
        title: 'Klinik Investasi Syariah',
        short_summary: 'Ruang konsultasi dan kajian prinsip pasar modal syariah.',
        description:
          'Sesi pendampingan dan diskusi tematik seputar mekanisme pasar modal syariah, kriteria efek syariah, serta irisan aspek hukum dan kepatuhan syariah untuk mahasiswa FSH.',
        icon_name: 'Scale',
        audience_tag: 'Perspektif Syariah & Hukum',
        cta_label: 'Lihat Detail Program',
        detail_points:
          'Diskusi konsep dasar pasar modal syariah dan fatwa terkait di Indonesia.|Sesi tanya jawab interaktif bagi mahasiswa yang ingin memahami aspek transaksi syariah.|Pendampingan literasi dasar secara santai dan bebas intimidasi.',
        order: 2,
        status: 'DRAFT',
        notes: 'Deskripsi awal — konfirmasi ke pengurus.',
      },
      {
        id: 'prog-riset',
        title: 'Riset Pasar',
        short_summary: 'Pengembangan nalar analitis melalui kajian emiten dan ekonomi.',
        description:
          'Wadah bagi anggota untuk belajar membaca laporan keuangan, mengkaji fenomena ekonomi makro-mikro, serta menyiapkan tim delegasi untuk kompetisi pasar modal tingkat nasional.',
        icon_name: 'LineChart',
        audience_tag: 'Riset & Delegasi Lomba',
        cta_label: 'Lihat Detail Program',
        detail_points:
          'Latihan membaca laporan tahunan dan profil perusahaan terbuka secara sistematis.|Diskusi kasus aktual pasar modal dan isu regulasi terkini.|Persiapan penulisan riset dan presentasi untuk lomba pasar modal.',
        order: 3,
        status: 'DRAFT',
        notes: 'Deskripsi awal — konfirmasi ke pengurus.',
      },
      {
        id: 'prog-kunjungan',
        title: 'Kunjungan Institusi',
        short_summary: 'Audiensi dan belajar langsung ke lembaga ekosistem pasar modal.',
        description:
          'Program kunjungan edukatif ke institusi pasar modal maupun mitra profesional agar mahasiswa memperoleh gambaran nyata mengenai alur kerja industri keuangan dan regulasi.',
        icon_name: 'Building2',
        audience_tag: 'Wawasan Industri & Kemitraan',
        cta_label: 'Lihat Detail Program',
        detail_points:
          'Pengenalan peran regulator, bursa, lembaga kliring, dan kustodian sentral.|Sesi dialog langsung dengan praktisi pasar modal dan hukum keuangan.|Membuka peluang kolaborasi pelatihan atau kegiatan bersama mitra.',
        order: 4,
        status: 'DRAFT',
        notes: 'Deskripsi awal — konfirmasi ke pengurus.',
      },
    ]
  );

  // 7. GALLERY
  const gallerySheet = workbook.addWorksheet('GALLERY');
  styleSheet(
    gallerySheet,
    [
      { header: 'id', key: 'id', width: 16 },
      { header: 'title', key: 'title', width: 30 },
      { header: 'category', key: 'category', width: 22 },
      { header: 'caption', key: 'caption', width: 44 },
      { header: 'description', key: 'description', width: 52 },
      { header: 'asset_key', key: 'asset_key', width: 22 },
      { header: 'date_label', key: 'date_label', width: 18 },
      { header: 'order', key: 'order', width: 8 },
      { header: 'status', key: 'status', width: 14 },
      { header: 'notes', key: 'notes', width: 32 },
    ],
    [
      {
        id: 'gal-seminar',
        title: 'Seminar Literasi Pasar Modal',
        category: 'Seminar',
        caption: 'Dokumentasi Seminar & Kuliah Umum Pasar Modal (Placeholder)',
        description:
          'Ruang untuk foto kegiatan seminar, dialog publik, atau webinar bersama narasumber dari akademisi maupun praktisi pasar modal.',
        asset_key: 'gallery_seminar',
        date_label: 'Arsip Menyusul',
        order: 1,
        status: 'DRAFT',
        notes: 'Ganti gambar lewat sheet ASSETS key: gallery_seminar.',
      },
      {
        id: 'gal-spm',
        title: 'Pelaksanaan Sekolah Pasar Modal',
        category: 'Sekolah Pasar Modal',
        caption: 'Dokumentasi Kelas Sekolah Pasar Modal (Placeholder)',
        description:
          'Ruang untuk foto sesi pembelajaran Sekolah Pasar Modal bersama mahasiswa FSH dan UIN Jakarta.',
        asset_key: 'gallery_spm',
        date_label: 'Arsip Menyusul',
        order: 2,
        status: 'DRAFT',
        notes: 'Ganti gambar lewat sheet ASSETS key: gallery_spm.',
      },
      {
        id: 'gal-kunjungan',
        title: 'Kunjungan Institusi & Mitra',
        category: 'Kunjungan Institusi',
        caption: 'Dokumentasi Kunjungan ke Institusi Pasar Modal (Placeholder)',
        description:
          'Ruang untuk foto kegiatan studi banding atau kunjungan resmi ke lembaga ekosistem pasar modal dan mitra.',
        asset_key: 'gallery_kunjungan',
        date_label: 'Arsip Menyusul',
        order: 3,
        status: 'DRAFT',
        notes: 'Ganti gambar lewat sheet ASSETS key: gallery_kunjungan.',
      },
      {
        id: 'gal-rapat',
        title: 'Rapat & Koordinasi Organisasi',
        category: 'Rapat & Kegiatan',
        caption: 'Dokumentasi Rapat Kerja & Kegiatan Internal (Placeholder)',
        description:
          'Ruang untuk foto rapat pengurus, upgrading anggota, dan diskusi rutin internal GIBEI FSH UIN Jakarta.',
        asset_key: 'gallery_rapat',
        date_label: 'Arsip Menyusul',
        order: 4,
        status: 'DRAFT',
        notes: 'Ganti gambar lewat sheet ASSETS key: gallery_rapat.',
      },
    ]
  );

  // 8. LEADERSHIP
  const leadershipSheet = workbook.addWorksheet('LEADERSHIP');
  styleSheet(
    leadershipSheet,
    [
      { header: 'id', key: 'id', width: 16 },
      { header: 'role_type', key: 'role_type', width: 14 },
      { header: 'title', key: 'title', width: 30 },
      { header: 'leader_name', key: 'leader_name', width: 32 },
      { header: 'division_code', key: 'division_code', width: 14 },
      { header: 'description', key: 'description', width: 54 },
      { header: 'asset_key', key: 'asset_key', width: 20 },
      { header: 'order', key: 'order', width: 8 },
      { header: 'status', key: 'status', width: 14 },
      { header: 'notes', key: 'notes', width: 32 },
    ],
    [
      {
        id: 'lead-director',
        role_type: 'DIRECTOR',
        title: 'Direktur Utama',
        leader_name: 'Nama & Foto Pengurus Menyusul',
        division_code: 'PIMPINAN',
        description:
          'Koordinator utama arah gerak organisasi, tata kelola program kerja, serta representasi kemitraan GIBEI FSH UIN Jakarta.',
        asset_key: 'team_director',
        order: 1,
        status: 'DRAFT',
        notes: 'Isi nama resmi Direktur Utama jika struktur kabinet sudah ditetapkan.',
      },
      {
        id: 'div-edukasi',
        role_type: 'DIVISION',
        title: 'Divisi Edukasi & Literasi',
        leader_name: 'Struktur divisi dapat diedit via Excel',
        division_code: 'DIV-01',
        description:
          'Merancang kurikulum Sekolah Pasar Modal, Klinik Investasi Syariah, dan materi pengenalan bagi mahasiswa pemula.',
        asset_key: 'team_division',
        order: 2,
        status: 'DRAFT',
        notes: 'Sesuaikan nama divisi dengan AD/ART atau kabinet berjalan.',
      },
      {
        id: 'div-riset',
        role_type: 'DIVISION',
        title: 'Divisi Riset & Analisis Pasar',
        leader_name: 'Struktur divisi dapat diedit via Excel',
        division_code: 'DIV-02',
        description:
          'Mengelola kelompok studi analisis fundamental/teknikal, kajian ekonomi syariah, dan pembinaan delegasi lomba.',
        asset_key: 'team_division',
        order: 3,
        status: 'DRAFT',
        notes: 'Sesuaikan nama divisi dengan AD/ART atau kabinet berjalan.',
      },
      {
        id: 'div-humas',
        role_type: 'DIVISION',
        title: 'Divisi Kemitraan & Humas',
        leader_name: 'Struktur divisi dapat diedit via Excel',
        division_code: 'DIV-03',
        description:
          'Menjembatani komunikasi dengan lembaga pasar modal, perusahaan sekuritas mitra, pembicara, dan kolaborasi antar-kampus.',
        asset_key: 'team_division',
        order: 4,
        status: 'DRAFT',
        notes: 'Sesuaikan nama divisi dengan AD/ART atau kabinet berjalan.',
      },
      {
        id: 'div-media',
        role_type: 'DIVISION',
        title: 'Divisi Media & Pengembangan SDM',
        leader_name: 'Struktur divisi dapat diedit via Excel',
        division_code: 'DIV-04',
        description:
          'Mengelola publikasi konten edukasi digital, rekrutmen anggota baru, serta penguatan kapasitas internal organisasi.',
        asset_key: 'team_division',
        order: 5,
        status: 'DRAFT',
        notes: 'Sesuaikan nama divisi dengan AD/ART atau kabinet berjalan.',
      },
    ]
  );

  // 9. PARTNERS
  const partnersSheet = workbook.addWorksheet('PARTNERS');
  styleSheet(
    partnersSheet,
    [
      { header: 'id', key: 'id', width: 16 },
      { header: 'name', key: 'name', width: 38 },
      { header: 'short_name', key: 'short_name', width: 16 },
      { header: 'group_type', key: 'group_type', width: 22 },
      { header: 'role_description', key: 'role_description', width: 48 },
      { header: 'asset_key', key: 'asset_key', width: 20 },
      { header: 'verification_note', key: 'verification_note', width: 42 },
      { header: 'website_url', key: 'website_url', width: 26 },
      { header: 'order', key: 'order', width: 8 },
      { header: 'status', key: 'status', width: 14 },
      { header: 'notes', key: 'notes', width: 30 },
    ],
    [
      {
        id: 'part-gibei',
        name: 'Galeri Investasi BEI FSH UIN Jakarta',
        short_name: 'GIBEI FSH',
        group_type: 'ECOSYSTEM',
        role_description: 'Unit edukasi dan literasi pasar modal di lingkungan Fakultas Syariah dan Hukum.',
        asset_key: 'partner_gibei',
        verification_note: 'Slot aset logo resmi menyusul',
        website_url: '',
        order: 1,
        status: 'DRAFT',
        notes: 'Identitas galeri internal.',
      },
      {
        id: 'part-idx',
        name: 'Bursa Efek Indonesia (BEI / IDX)',
        short_name: 'BEI / IDX',
        group_type: 'ECOSYSTEM',
        role_description: 'Institusi penyelenggara dan pengembang ekosistem Galeri Investasi di perguruan tinggi.',
        asset_key: 'partner_idx',
        verification_note: 'Gunakan logo resmi sesuai izin & pedoman merek',
        website_url: '',
        order: 2,
        status: 'DRAFT',
        notes: 'Institusi ekosistem pasar modal.',
      },
      {
        id: 'part-ojk',
        name: 'Otoritas Jasa Keuangan (OJK)',
        short_name: 'OJK',
        group_type: 'ECOSYSTEM',
        role_description: 'Regulator dan pengawas sektor jasa keuangan serta program literasi keuangan nasional.',
        asset_key: 'partner_ojk',
        verification_note: 'Gunakan logo resmi sesuai izin & pedoman merek',
        website_url: '',
        order: 3,
        status: 'DRAFT',
        notes: 'Institusi ekosistem pasar modal.',
      },
      {
        id: 'part-ksei',
        name: 'PT Kustodian Sentral Efek Indonesia (KSEI)',
        short_name: 'KSEI',
        group_type: 'ECOSYSTEM',
        role_description: 'Lembaga penyimpanan dan penyelesaian transaksi efek di pasar modal Indonesia.',
        asset_key: 'partner_ksei',
        verification_note: 'Gunakan logo resmi sesuai izin & pedoman merek',
        website_url: '',
        order: 4,
        status: 'DRAFT',
        notes: 'Institusi ekosistem pasar modal.',
      },
      {
        id: 'part-idclear',
        name: 'PT Kliring Penjaminan Efek Indonesia (IDClear)',
        short_name: 'IDClear',
        group_type: 'ECOSYSTEM',
        role_description: 'Lembaga kliring dan penjaminan penyelesaian transaksi bursa.',
        asset_key: 'partner_idclear',
        verification_note: 'Gunakan logo resmi sesuai izin & pedoman merek',
        website_url: '',
        order: 5,
        status: 'DRAFT',
        notes: 'Institusi ekosistem pasar modal.',
      },
      {
        id: 'part-ikisi',
        name: 'IKISI (Perlu Konfirmasi Nama Lengkap & Status)',
        short_name: 'IKISI',
        group_type: 'SECURITIES_OR_PARTNER',
        role_description: 'Slot perusahaan sekuritas atau mitra kolaborasi yang tercatat dalam catatan brief awal.',
        asset_key: 'partner_ikisi',
        verification_note: 'Nama lengkap dan status kemitraan resmi wajib dikonfirmasi sebelum rilis publik.',
        website_url: '',
        order: 1,
        status: 'DRAFT',
        notes: 'Kelompok terpisah: SECURITIES_OR_PARTNER.',
      },
    ]
  );

  // 10. FAQ
  const faqSheet = workbook.addWorksheet('FAQ');
  styleSheet(
    faqSheet,
    [
      { header: 'id', key: 'id', width: 12 },
      { header: 'question', key: 'question', width: 44 },
      { header: 'answer', key: 'answer', width: 64 },
      { header: 'category', key: 'category', width: 16 },
      { header: 'order', key: 'order', width: 8 },
      { header: 'status', key: 'status', width: 14 },
      { header: 'notes', key: 'notes', width: 28 },
    ],
    [
      {
        id: 'faq-1',
        question: 'Apa itu GIBEI FSH UIN Jakarta?',
        answer:
          'GIBEI FSH (Galeri Investasi Bursa Efek Indonesia Fakultas Syariah dan Hukum) adalah wadah edukasi, riset, dan literasi pasar modal di lingkungan FSH UIN Syarif Hidayatullah Jakarta bagi mahasiswa maupun masyarakat kampus.',
        category: 'Umum',
        order: 1,
        status: 'DRAFT',
        notes: 'FAQ generik 1.',
      },
      {
        id: 'faq-2',
        question: 'Siapa saja yang dapat mengikuti kegiatan GIBEI FSH?',
        answer:
          'Kegiatan edukasi terbuka bagi seluruh mahasiswa FSH maupun jurusan lain di UIN Jakarta (termasuk mahasiswa non-ekonomi) yang ingin belajar mengenal pasar modal dari dasar.',
        category: 'Kepesertaan',
        order: 2,
        status: 'DRAFT',
        notes: 'FAQ generik 2.',
      },
      {
        id: 'faq-3',
        question: 'Apa itu Sekolah Pasar Modal (SPM)?',
        answer:
          'Sekolah Pasar Modal adalah program edukasi terstruktur yang membahas konsep dasar pasar modal, pengenalan instrumen investasi, manajemen risiko, dan tata cara berinvestasi secara legal dan rasional.',
        category: 'Program',
        order: 3,
        status: 'DRAFT',
        notes: 'FAQ generik 3.',
      },
      {
        id: 'faq-4',
        question: 'Bagaimana cara mengikuti kegiatan atau bergabung menjadi anggota?',
        answer:
          'Informasi jadwal kegiatan dan pembukaan rekrutmen akan diperbarui oleh pengurus. Anda dapat menggunakan formulir pratinjau kontak atau menghubungi narahubung resmi setelah tautan kontak diaktifkan di Excel.',
        category: 'Pendaftaran',
        order: 4,
        status: 'DRAFT',
        notes: 'FAQ generik 4.',
      },
      {
        id: 'faq-5',
        question: 'Bagaimana menghubungi GIBEI FSH untuk kolaborasi, lomba, atau pelatihan?',
        answer:
          'Mitra eksternal, himpunan mahasiswa, atau instansi dapat menghubungi narahubung kemitraan melalui saluran kontak resmi pada bagian Kontak di halaman ini setelah diisi oleh pengurus.',
        category: 'Kemitraan',
        order: 5,
        status: 'DRAFT',
        notes: 'FAQ generik 5.',
      },
    ]
  );

  // 11. CONTACT
  const contactSheet = workbook.addWorksheet('CONTACT');
  styleSheet(
    contactSheet,
    [
      { header: 'key', key: 'key', width: 16 },
      { header: 'label', key: 'label', width: 24 },
      { header: 'value', key: 'value', width: 48 },
      { header: 'url', key: 'url', width: 40 },
      { header: 'status', key: 'status', width: 14 },
      { header: 'notes', key: 'notes', width: 38 },
    ],
    [
      {
        key: 'whatsapp',
        label: 'WhatsApp Narahubung',
        value: 'Belum dikonfigurasi (isi nomor/link di Excel)',
        url: '',
        status: 'DRAFT',
        notes: 'Isi format https://wa.me/628xxxxxxxxxx saat nomor resmi aktif.',
      },
      {
        key: 'instagram',
        label: 'Instagram',
        value: 'Akun belum ditautkan',
        url: '',
        status: 'DRAFT',
        notes: 'Contoh value: @gibeifsh_uinjkt & url: https://instagram.com/...',
      },
      {
        key: 'tiktok',
        label: 'TikTok',
        value: 'Akun belum ditautkan',
        url: '',
        status: 'DRAFT',
        notes: 'Isi handle & url resmi saat tersedia.',
      },
      {
        key: 'linkedin',
        label: 'LinkedIn',
        value: 'Akun belum ditautkan',
        url: '',
        status: 'DRAFT',
        notes: 'Isi halaman LinkedIn organisasi resmi saat tersedia.',
      },
      {
        key: 'email',
        label: 'Email Kemitraan',
        value: 'Belum dikonfigurasi (isi di Excel)',
        url: '',
        status: 'DRAFT',
        notes: 'Format url: mailto:email@contoh.ac.id',
      },
      {
        key: 'location',
        label: 'Lokasi Galeri',
        value: 'Fakultas Syariah dan Hukum, UIN Syarif Hidayatullah Jakarta (Detail ruangan menyusul)',
        url: '',
        status: 'DRAFT',
        notes: 'Isi detail gedung/lantai dan link Google Maps di kolom url jika ada.',
      },
    ]
  );

  // 12. ASSETS
  const assetsSheet = workbook.addWorksheet('ASSETS');
  styleSheet(
    assetsSheet,
    [
      { header: 'asset_key', key: 'asset_key', width: 22 },
      { header: 'category', key: 'category', width: 14 },
      { header: 'label', key: 'label', width: 30 },
      { header: 'file_path', key: 'file_path', width: 42 },
      { header: 'alt_text', key: 'alt_text', width: 42 },
      { header: 'is_placeholder', key: 'is_placeholder', width: 16 },
      { header: 'status', key: 'status', width: 14 },
      { header: 'notes', key: 'notes', width: 36 },
    ],
    [
      { asset_key: 'brand_logo', category: 'brand', label: 'Logo GIBEI FSH', file_path: '/assets/brand/gibei-logo.svg', alt_text: 'Logo GIBEI FSH UIN Jakarta', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Ganti dengan logo PNG/SVG/WebP resmi.' },
      { asset_key: 'hero_illustration', category: 'brand', label: 'Ilustrasi Hero', file_path: '/assets/brand/hero-illustration.svg', alt_text: 'Ilustrasi dekoratif grafik pasar modal GIBEI FSH', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Ilustrasi utama hero.' },
      { asset_key: 'gallery_seminar', category: 'gallery', label: 'Foto Seminar', file_path: '/assets/gallery/seminar-placeholder.svg', alt_text: 'Placeholder dokumentasi seminar pasar modal GIBEI FSH', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Simpan foto baru di public/assets/gallery/.' },
      { asset_key: 'gallery_spm', category: 'gallery', label: 'Foto Sekolah Pasar Modal', file_path: '/assets/gallery/spm-placeholder.svg', alt_text: 'Placeholder dokumentasi Sekolah Pasar Modal GIBEI FSH', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Disarankan format .webp atau .avif.' },
      { asset_key: 'gallery_kunjungan', category: 'gallery', label: 'Foto Kunjungan Institusi', file_path: '/assets/gallery/kunjungan-placeholder.svg', alt_text: 'Placeholder dokumentasi kunjungan institusi GIBEI FSH', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Disarankan rasio 16:10 atau 3:2.' },
      { asset_key: 'gallery_rapat', category: 'gallery', label: 'Foto Rapat & Kegiatan', file_path: '/assets/gallery/rapat-placeholder.svg', alt_text: 'Placeholder dokumentasi rapat dan kegiatan GIBEI FSH', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Simpan foto baru di public/assets/gallery/.' },
      { asset_key: 'team_director', category: 'team', label: 'Foto Direktur Utama', file_path: '/assets/team/director-placeholder.svg', alt_text: 'Placeholder foto Direktur Utama GIBEI FSH', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Simpan foto pengurus di public/assets/team/.' },
      { asset_key: 'team_division', category: 'team', label: 'Visual Divisi', file_path: '/assets/team/division-placeholder.svg', alt_text: 'Placeholder visual divisi GIBEI FSH', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Bisa dibuat per divisi jika foto tersedia.' },
      { asset_key: 'partner_gibei', category: 'partners', label: 'Logo GIBEI FSH', file_path: '/assets/partners/gibei.svg', alt_text: 'Slot logo GIBEI FSH UIN Jakarta', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Ganti jika logo resmi beresolusi tinggi tersedia.' },
      { asset_key: 'partner_idx', category: 'partners', label: 'Logo BEI / IDX', file_path: '/assets/partners/idx.svg', alt_text: 'Slot logo Bursa Efek Indonesia (IDX)', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Ganti dengan aset logo resmi BEI.' },
      { asset_key: 'partner_ojk', category: 'partners', label: 'Logo OJK', file_path: '/assets/partners/ojk.svg', alt_text: 'Slot logo Otoritas Jasa Keuangan (OJK)', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Ganti dengan aset logo resmi OJK.' },
      { asset_key: 'partner_ksei', category: 'partners', label: 'Logo KSEI', file_path: '/assets/partners/ksei.svg', alt_text: 'Slot logo KSEI', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Ganti dengan aset logo resmi KSEI.' },
      { asset_key: 'partner_idclear', category: 'partners', label: 'Logo IDClear', file_path: '/assets/partners/idclear.svg', alt_text: 'Slot logo IDClear', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Ganti dengan aset logo resmi IDClear.' },
      { asset_key: 'partner_ikisi', category: 'partners', label: 'Logo IKISI (Draft)', file_path: '/assets/partners/ikisi.svg', alt_text: 'Slot logo mitra IKISI (perlu konfirmasi)', is_placeholder: 'TRUE', status: 'DRAFT', notes: 'Konfirmasi nama perusahaan & logo resmi.' },
    ]
  );

  await workbook.xlsx.writeFile(OUTPUT_PATH);
  console.log(`Workbook berhasil dibuat di: ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error('Gagal membuat workbook:', err);
  process.exit(1);
});
