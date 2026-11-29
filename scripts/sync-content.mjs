import fs from 'node:fs';
import path from 'node:path';
import ExcelJS from 'exceljs';

const ROOT_DIR = process.cwd();
const EXCEL_PATH = path.join(ROOT_DIR, 'content', 'content-manager.xlsx');
const OUTPUT_PATH = path.join(ROOT_DIR, 'src', 'generated', 'content.json');

const VALID_STATUSES = new Set(['DRAFT', 'APPROVED', 'HIDDEN']);

const DEFAULT_FALLBACK = {
  global: {
    siteName: 'GIBEI FSH UIN Jakarta',
    shortName: 'GIBEI FSH',
    institutionName: 'Fakultas Syariah dan Hukum — UIN Syarif Hidayatullah Jakarta',
    tagline: 'Ruang Edukasi & Literasi Pasar Modal Mahasiswa',
    prototypeNotice:
      'Prototipe UI/UX Tahap Awal — Konten masih bersifat generik/draft dan menunggu verifikasi resmi pengurus.',
    seoTitle: 'GIBEI FSH UIN Jakarta — Galeri Investasi Bursa Efek Indonesia (Prototipe)',
    seoDescription:
      'Prototipe profil Galeri Investasi Bursa Efek Indonesia (GIBEI) Fakultas Syariah dan Hukum UIN Syarif Hidayatullah Jakarta.',
    footerDescription:
      'Wadah edukasi, literasi, dan pengembangan wawasan pasar modal bagi mahasiswa Fakultas Syariah dan Hukum serta sivitas akademika UIN Syarif Hidayatullah Jakarta.',
    copyrightText: '© 2026 GIBEI FSH UIN Jakarta (Prototipe UI/UX). Konten dikelola melalui Excel.',
    navCtaLabel: 'Hubungi Kami',
    status: 'DRAFT',
  },
  hero: {
    badgeText: 'Prototipe Profil • Edukasi Pasar Modal Mahasiswa',
    headline: 'Pasar Modal Bukan Hanya untuk Anak Ekonomi.',
    subheadline:
      'Kenali pasar modal, bangun wawasan finansial, dan temukan ruang untuk berkembang bersama GIBEI FSH UIN Jakarta.',
    primaryCtaLabel: 'Jelajahi Program',
    primaryCtaTarget: '#programs',
    secondaryCtaLabel: 'Kenali GIBEI',
    secondaryCtaTarget: '#about',
    recruitCtaLabel: 'Minat Gabung / Tanya Pengurus',
    partnerCtaLabel: 'Ajukan Kolaborasi',
    visualCaption: 'Grafik dekoratif literasi pasar modal — bukan data harga saham riil.',
    status: 'DRAFT',
  },
  about: [
    {
      key: 'description',
      category: 'overview',
      title: 'Mengenal GIBEI FSH UIN Jakarta',
      content:
        'Galeri Investasi Bursa Efek Indonesia (GIBEI) Fakultas Syariah dan Hukum UIN Syarif Hidayatullah Jakarta merupakan ruang belajar dan organisasi kemahasiswaan yang berfokus pada pengenalan, literasi, serta kajian pasar modal bagi seluruh mahasiswa.',
      order: 1,
      status: 'DRAFT',
    },
  ],
  highlights: [
    {
      id: 'hl-members',
      label: 'Jumlah Anggota Aktif',
      value: '—',
      unitNote: 'Data akan diperbarui',
      description: 'Total anggota terdaftar GIBEI FSH pada periode berjalan.',
      order: 1,
      status: 'DRAFT',
    },
  ],
  programs: [],
  gallery: [],
  leadership: {
    director: null,
    divisions: [],
  },
  partners: {
    ecosystem: [],
    securitiesOrPartners: [],
  },
  faq: [],
  contact: {},
  assets: {},
};

function cellToString(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'object') {
    if ('text' in value && typeof value.text === 'string') return value.text.trim();
    if ('richText' in value && Array.isArray(value.richText)) {
      return value.richText.map((item) => item.text || '').join('').trim();
    }
    if ('result' in value) return String(value.result ?? '').trim();
  }
  return String(value).trim();
}

function normalizeStatus(rawStatus, warnings, context) {
  const normalized = cellToString(rawStatus).toUpperCase();
  if (!normalized) {
    warnings.push(`[${context}] Kolom status kosong, otomatis disetel ke DRAFT.`);
    return 'DRAFT';
  }
  if (!VALID_STATUSES.has(normalized)) {
    warnings.push(
      `[${context}] Status "${normalized}" tidak valid (harus DRAFT/APPROVED/HIDDEN), otomatis disetel ke DRAFT.`
    );
    return 'DRAFT';
  }
  return normalized;
}

function parseBool(value, fallback = true) {
  const s = cellToString(value).toUpperCase();
  if (!s) return fallback;
  if (s === 'TRUE' || s === '1' || s === 'YES' || s === 'YA') return true;
  if (s === 'FALSE' || s === '0' || s === 'NO' || s === 'TIDAK') return false;
  return fallback;
}

function parseOrder(value, fallbackIndex) {
  const num = Number(cellToString(value));
  return Number.isFinite(num) && num > 0 ? num : fallbackIndex;
}

function readSheetRows(workbook, sheetName, warnings) {
  const sheet = workbook.getWorksheet(sheetName);
  if (!sheet) {
    warnings.push(`Sheet "${sheetName}" tidak ditemukan di workbook.`);
    return null;
  }

  const headerRow = sheet.getRow(1);
  const headers = [];
  headerRow.eachCell({ includeEmpty: false }, (cell, colNumber) => {
    headers[colNumber] = cellToString(cell.value).toLowerCase();
  });

  if (headers.filter(Boolean).length === 0) {
    warnings.push(`Sheet "${sheetName}" tidak memiliki header pada baris 1.`);
    return [];
  }

  const rows = [];
  for (let rowIdx = 2; rowIdx <= sheet.rowCount; rowIdx += 1) {
    const row = sheet.getRow(rowIdx);
    const obj = { __rowNumber: rowIdx };
    let hasContent = false;

    for (let colIdx = 1; colIdx < headers.length; colIdx += 1) {
      const key = headers[colIdx];
      if (!key) continue;
      const val = cellToString(row.getCell(colIdx).value);
      if (val !== '') hasContent = true;
      obj[key] = val;
    }

    if (hasContent) rows.push(obj);
  }
  return rows;
}

function resolveAsset(assetsMap, assetKey, fallbackPath, fallbackAlt) {
  const found = assetsMap[assetKey];
  if (!found || found.status === 'HIDDEN' || !found.filePath) {
    return {
      imagePath: fallbackPath,
      imageAlt: fallbackAlt,
      isPlaceholder: true,
    };
  }
  return {
    imagePath: found.filePath,
    imageAlt: found.altText || fallbackAlt,
    isPlaceholder: found.isPlaceholder,
  };
}

function writeJson(data) {
  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

async function sync() {
  const warnings = [];

  if (!fs.existsSync(EXCEL_PATH)) {
    warnings.push(
      `File Excel tidak ditemukan di "${EXCEL_PATH}". Menggunakan fallback bawaan.`
    );
    const fallbackOutput = {
      meta: {
        generatedAt: new Date().toISOString(),
        source: 'fallback',
        warnings,
      },
      ...DEFAULT_FALLBACK,
    };
    writeJson(fallbackOutput);
    console.warn('⚠️  [sync-content] Workbook tidak ditemukan, fallback JSON dibuat.');
    return;
  }

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(EXCEL_PATH);

  // 1. ASSETS (parsed first so other sheets can resolve asset_key)
  const assetsRows = readSheetRows(workbook, 'ASSETS', warnings) ?? [];
  const assets = {};
  for (const row of assetsRows) {
    const assetKey = row.asset_key;
    if (!assetKey) {
      warnings.push(`[ASSETS baris ${row.__rowNumber}] asset_key kosong, baris dilewati.`);
      continue;
    }
    const status = normalizeStatus(row.status, warnings, `ASSETS:${assetKey}`);
    if (status === 'HIDDEN') continue;

    if (!row.file_path) {
      warnings.push(`[ASSETS:${assetKey}] file_path kosong, baris dilewati.`);
      continue;
    }

    assets[assetKey] = {
      assetKey,
      category: row.category || 'general',
      label: row.label || assetKey,
      filePath: row.file_path,
      altText: row.alt_text || row.label || assetKey,
      isPlaceholder: parseBool(row.is_placeholder, true),
      status,
      notes: row.notes || undefined,
    };
  }

  // 2. GLOBAL
  const globalRows = readSheetRows(workbook, 'GLOBAL', warnings);
  const globalMap = new Map();
  let globalStatus = 'APPROVED';
  if (globalRows) {
    for (const row of globalRows) {
      if (!row.key) continue;
      const status = normalizeStatus(row.status, warnings, `GLOBAL:${row.key}`);
      if (status === 'HIDDEN') continue;
      if (status === 'DRAFT') globalStatus = 'DRAFT';
      globalMap.set(row.key, row.value);
    }
  }
  const global = {
    siteName: globalMap.get('site_name') || DEFAULT_FALLBACK.global.siteName,
    shortName: globalMap.get('short_name') || DEFAULT_FALLBACK.global.shortName,
    institutionName: globalMap.get('institution_name') || DEFAULT_FALLBACK.global.institutionName,
    tagline: globalMap.get('tagline') || DEFAULT_FALLBACK.global.tagline,
    prototypeNotice: globalMap.has('prototype_notice')
      ? globalMap.get('prototype_notice')
      : '',
    seoTitle: globalMap.get('seo_title') || DEFAULT_FALLBACK.global.seoTitle,
    seoDescription: globalMap.get('seo_description') || DEFAULT_FALLBACK.global.seoDescription,
    footerDescription:
      globalMap.get('footer_description') || DEFAULT_FALLBACK.global.footerDescription,
    copyrightText: globalMap.get('copyright_text') || DEFAULT_FALLBACK.global.copyrightText,
    navCtaLabel: globalMap.get('nav_cta_label') || DEFAULT_FALLBACK.global.navCtaLabel,
    status: globalStatus,
  };

  // 3. HERO
  const heroRows = readSheetRows(workbook, 'HERO', warnings);
  const heroMap = new Map();
  let heroStatus = 'APPROVED';
  if (heroRows) {
    for (const row of heroRows) {
      if (!row.key) continue;
      const status = normalizeStatus(row.status, warnings, `HERO:${row.key}`);
      if (status === 'HIDDEN') continue;
      if (status === 'DRAFT') heroStatus = 'DRAFT';
      heroMap.set(row.key, row.value);
    }
  }
  const hero = {
    badgeText: heroMap.get('badge_text') || DEFAULT_FALLBACK.hero.badgeText,
    headline: heroMap.get('headline') || DEFAULT_FALLBACK.hero.headline,
    subheadline: heroMap.get('subheadline') || DEFAULT_FALLBACK.hero.subheadline,
    primaryCtaLabel: heroMap.get('primary_cta_label') || DEFAULT_FALLBACK.hero.primaryCtaLabel,
    primaryCtaTarget: heroMap.get('primary_cta_target') || DEFAULT_FALLBACK.hero.primaryCtaTarget,
    secondaryCtaLabel:
      heroMap.get('secondary_cta_label') || DEFAULT_FALLBACK.hero.secondaryCtaLabel,
    secondaryCtaTarget:
      heroMap.get('secondary_cta_target') || DEFAULT_FALLBACK.hero.secondaryCtaTarget,
    recruitCtaLabel: heroMap.get('recruit_cta_label') || DEFAULT_FALLBACK.hero.recruitCtaLabel,
    partnerCtaLabel: heroMap.get('partner_cta_label') || DEFAULT_FALLBACK.hero.partnerCtaLabel,
    visualCaption: heroMap.get('visual_caption') || DEFAULT_FALLBACK.hero.visualCaption,
    status: heroStatus,
  };

  // 4. ABOUT
  const aboutRows = readSheetRows(workbook, 'ABOUT', warnings);
  const validAboutCategories = new Set(['overview', 'literacy', 'vision', 'mission', 'value']);
  const about = (aboutRows ?? [])
    .map((row, idx) => {
      const key = row.key || `about-${idx + 1}`;
      const status = normalizeStatus(row.status, warnings, `ABOUT:${key}`);
      if (status === 'HIDDEN') return null;
      if (!row.title || !row.content) {
        warnings.push(`[ABOUT:${key}] title atau content kosong, baris dilewati.`);
        return null;
      }
      const category = validAboutCategories.has(row.category) ? row.category : 'overview';
      return {
        key,
        category,
        title: row.title,
        content: row.content,
        order: parseOrder(row.order, idx + 1),
        status,
        notes: row.notes || undefined,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order);

  // 5. HIGHLIGHTS
  const highlightRows = readSheetRows(workbook, 'HIGHLIGHTS', warnings);
  const highlights = (highlightRows ?? [])
    .map((row, idx) => {
      const id = row.id || `hl-${idx + 1}`;
      const status = normalizeStatus(row.status, warnings, `HIGHLIGHTS:${id}`);
      if (status === 'HIDDEN') return null;
      if (!row.label) {
        warnings.push(`[HIGHLIGHTS:${id}] label kosong, baris dilewati.`);
        return null;
      }
      return {
        id,
        label: row.label,
        value: row.value || '—',
        unitNote: row.unit_note || 'Data akan diperbarui',
        description: row.description || '',
        order: parseOrder(row.order, idx + 1),
        status,
        notes: row.notes || undefined,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order);

  // 6. PROGRAMS
  const programRows = readSheetRows(workbook, 'PROGRAMS', warnings);
  const programs = (programRows ?? [])
    .map((row, idx) => {
      const id = row.id || `prog-${idx + 1}`;
      const status = normalizeStatus(row.status, warnings, `PROGRAMS:${id}`);
      if (status === 'HIDDEN') return null;
      if (!row.title || !row.description) {
        warnings.push(`[PROGRAMS:${id}] title atau description kosong, baris dilewati.`);
        return null;
      }
      return {
        id,
        title: row.title,
        shortSummary: row.short_summary || row.description,
        description: row.description,
        iconName: row.icon_name || 'BookOpen',
        audienceTag: row.audience_tag || 'Terbuka untuk Mahasiswa',
        ctaLabel: row.cta_label || 'Lihat Detail Program',
        detailPoints: row.detail_points
          ? row.detail_points
              .split('|')
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        order: parseOrder(row.order, idx + 1),
        status,
        notes: row.notes || undefined,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order);

  // 7. GALLERY
  const galleryRows = readSheetRows(workbook, 'GALLERY', warnings);
  const gallery = (galleryRows ?? [])
    .map((row, idx) => {
      const id = row.id || `gal-${idx + 1}`;
      const status = normalizeStatus(row.status, warnings, `GALLERY:${id}`);
      if (status === 'HIDDEN') return null;
      if (!row.title || !row.caption) {
        warnings.push(`[GALLERY:${id}] title atau caption kosong, baris dilewati.`);
        return null;
      }
      const resolved = resolveAsset(
        assets,
        row.asset_key,
        '/assets/gallery/seminar-placeholder.svg',
        row.caption
      );
      return {
        id,
        title: row.title,
        category: row.category || 'Kegiatan',
        caption: row.caption,
        description: row.description || '',
        assetKey: row.asset_key || '',
        imagePath: resolved.imagePath,
        imageAlt: resolved.imageAlt,
        isPlaceholder: resolved.isPlaceholder,
        dateLabel: row.date_label || 'Arsip Menyusul',
        order: parseOrder(row.order, idx + 1),
        status,
        notes: row.notes || undefined,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order);

  // 8. LEADERSHIP
  const leadershipRows = readSheetRows(workbook, 'LEADERSHIP', warnings);
  const leadershipItems = (leadershipRows ?? [])
    .map((row, idx) => {
      const id = row.id || `lead-${idx + 1}`;
      const status = normalizeStatus(row.status, warnings, `LEADERSHIP:${id}`);
      if (status === 'HIDDEN') return null;
      if (!row.title) {
        warnings.push(`[LEADERSHIP:${id}] title kosong, baris dilewati.`);
        return null;
      }
      const roleType = row.role_type?.toUpperCase() === 'DIRECTOR' ? 'DIRECTOR' : 'DIVISION';
      const resolved = resolveAsset(
        assets,
        row.asset_key,
        roleType === 'DIRECTOR'
          ? '/assets/team/director-placeholder.svg'
          : '/assets/team/division-placeholder.svg',
        row.title
      );
      return {
        id,
        roleType,
        title: row.title,
        leaderName: row.leader_name || 'Menyusul',
        divisionCode: row.division_code || '',
        description: row.description || '',
        assetKey: row.asset_key || '',
        imagePath: resolved.imagePath,
        imageAlt: resolved.imageAlt,
        isPlaceholder: resolved.isPlaceholder,
        order: parseOrder(row.order, idx + 1),
        status,
        notes: row.notes || undefined,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order);

  const director = leadershipItems.find((item) => item.roleType === 'DIRECTOR') ?? null;
  const divisions = leadershipItems.filter((item) => item.roleType === 'DIVISION');

  // 9. PARTNERS
  const partnerRows = readSheetRows(workbook, 'PARTNERS', warnings);
  const partnerItems = (partnerRows ?? [])
    .map((row, idx) => {
      const id = row.id || `part-${idx + 1}`;
      const status = normalizeStatus(row.status, warnings, `PARTNERS:${id}`);
      if (status === 'HIDDEN') return null;
      if (!row.name) {
        warnings.push(`[PARTNERS:${id}] name kosong, baris dilewati.`);
        return null;
      }
      const groupType =
        row.group_type?.toUpperCase() === 'SECURITIES_OR_PARTNER'
          ? 'SECURITIES_OR_PARTNER'
          : 'ECOSYSTEM';
      const resolved = resolveAsset(
        assets,
        row.asset_key,
        '/assets/partners/gibei.svg',
        row.name
      );
      return {
        id,
        name: row.name,
        shortName: row.short_name || row.name,
        groupType,
        roleDescription: row.role_description || '',
        assetKey: row.asset_key || '',
        imagePath: resolved.imagePath,
        imageAlt: resolved.imageAlt,
        isPlaceholder: resolved.isPlaceholder,
        verificationNote: row.verification_note || '',
        websiteUrl: row.website_url || '',
        order: parseOrder(row.order, idx + 1),
        status,
        notes: row.notes || undefined,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order);

  const partners = {
    ecosystem: partnerItems.filter((p) => p.groupType === 'ECOSYSTEM'),
    securitiesOrPartners: partnerItems.filter((p) => p.groupType === 'SECURITIES_OR_PARTNER'),
  };

  // 10. FAQ
  const faqRows = readSheetRows(workbook, 'FAQ', warnings);
  const faq = (faqRows ?? [])
    .map((row, idx) => {
      const id = row.id || `faq-${idx + 1}`;
      const status = normalizeStatus(row.status, warnings, `FAQ:${id}`);
      if (status === 'HIDDEN') return null;
      if (!row.question || !row.answer) {
        warnings.push(`[FAQ:${id}] question atau answer kosong, baris dilewati.`);
        return null;
      }
      return {
        id,
        question: row.question,
        answer: row.answer,
        category: row.category || 'Umum',
        order: parseOrder(row.order, idx + 1),
        status,
        notes: row.notes || undefined,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order);

  // 11. CONTACT
  const contactRows = readSheetRows(workbook, 'CONTACT', warnings);
  const contact = {};
  for (const row of contactRows ?? []) {
    if (!row.key) continue;
    const status = normalizeStatus(row.status, warnings, `CONTACT:${row.key}`);
    if (status === 'HIDDEN') continue;
    contact[row.key] = {
      key: row.key,
      label: row.label || row.key,
      value: row.value || 'Belum dikonfigurasi',
      url: row.url || '',
      status,
      notes: row.notes || undefined,
    };
  }

  const output = {
    meta: {
      generatedAt: new Date().toISOString(),
      source: 'excel',
      warnings,
    },
    global,
    hero,
    about: about.length > 0 ? about : DEFAULT_FALLBACK.about,
    highlights: highlights.length > 0 ? highlights : DEFAULT_FALLBACK.highlights,
    programs,
    gallery,
    leadership: {
      director,
      divisions,
    },
    partners,
    faq,
    contact,
    assets,
  };

  writeJson(output);

  console.log(`✅ [sync-content] Sinkronisasi berhasil -> ${path.relative(ROOT_DIR, OUTPUT_PATH)}`);
  console.log(
    `   Ringkasan: ${programs.length} program, ${gallery.length} galeri, ${divisions.length} divisi, ${partners.ecosystem.length + partners.securitiesOrPartners.length} mitra, ${faq.length} FAQ.`
  );
  if (warnings.length > 0) {
    console.warn(`⚠️  Ditemukan ${warnings.length} catatan validasi:`);
    warnings.forEach((w) => console.warn(`   - ${w}`));
  }
}

sync().catch((err) => {
  console.error('❌ [sync-content] Terjadi kesalahan saat membaca Excel, beralih ke fallback:', err);
  writeJson({
    meta: {
      generatedAt: new Date().toISOString(),
      source: 'fallback',
      warnings: [`Error membaca workbook: ${err?.message || String(err)}`],
    },
    ...DEFAULT_FALLBACK,
  });
});
