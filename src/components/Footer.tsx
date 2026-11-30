import { ArrowUpRight, FileSpreadsheet } from 'lucide-react';
import type { ContactChannel, GlobalContent } from '../types/content';

interface FooterProps {
  global: GlobalContent;
  contact: Record<string, ContactChannel>;
  logoPath: string;
  logoAlt: string;
  contentSource: 'excel' | 'fallback';
  onQuickContactClick: (topic?: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Tentang', href: '#about' },
  { label: 'Program', href: '#programs' },
  { label: 'Simulasi', href: '#simulator' },
  { label: 'Galeri', href: '#gallery' },
  { label: 'Struktur', href: '#leadership' },
  { label: 'Mitra', href: '#partners' },
  { label: 'Kontak', href: '#contact' },
];

export function Footer({
  global,
  contact,
  logoPath,
  logoAlt,
  contentSource,
  onQuickContactClick,
}: FooterProps) {
  const socialKeys = ['whatsapp', 'instagram', 'tiktok', 'linkedin'] as const;

  return (
    <footer className="relative overflow-hidden bg-[#0B0D11] text-slate-300">
      {/* Bold Editorial Closing Band */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-end lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-red-400">
              TERBUKA UNTUK MAHASISWA &amp; MITRA
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.0] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
              BANGUN LITERASI.
              <span className="block text-red-500">MULAI KOLABORASI.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onQuickContactClick('Tanya Rekrutmen / Daftar SPM')}
              className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#7A0000] px-7 text-xs font-bold uppercase tracking-wider text-white transition duration-200 hover:bg-[#B91C1C]"
            >
              Gabung / Tanya SPM
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => onQuickContactClick('Kolaborasi / Lomba / Pelatihan')}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-white/25 px-7 text-xs font-bold uppercase tracking-wider text-white transition duration-200 hover:border-white"
            >
              Ajukan Kemitraan
            </button>
          </div>
        </div>
      </div>

      {/* Institutional Brand Ending */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={logoPath}
                alt={logoAlt}
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 rounded-xl bg-white object-contain p-1"
              />
              <div>
                <p className="font-display text-base font-extrabold uppercase tracking-tight text-white">
                  {global.siteName}
                </p>
                <p className="text-xs text-slate-400">{global.institutionName}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {global.footerDescription}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-slate-300">
              <FileSpreadsheet className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              Sumber Konten: {contentSource === 'excel' ? 'content-manager.xlsx' : 'Fallback'}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-white">
              Navigasi
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-slate-400 transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-white">
              Kontak &amp; Media Sosial
            </h3>
            {contact.location ? (
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                {contact.location.value}
              </p>
            ) : null}

            <div className="mt-4 flex flex-wrap gap-2">
              {socialKeys.map((key) => {
                const item = contact[key];
                if (!item) return null;
                const isActive = /^(https?:\/\/|mailto:|tel:)/i.test(item.url || '');
                if (isActive) {
                  return (
                    <a
                      key={key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 px-3.5 text-xs font-semibold text-white transition hover:border-[#B91C1C] hover:bg-[#7A0000]"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  );
                }

                return (
                  <span
                    key={key}
                    className="inline-flex min-h-[36px] items-center rounded-full border border-white/10 px-3 text-xs text-slate-400"
                    title="Tautan belum diisi di Excel"
                  >
                    {item.label}: Kosong
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Giant Editorial Wordmark Echo */}
        <div
          aria-hidden="true"
          className="mt-12 select-none overflow-hidden border-t border-white/10 pt-8 text-center font-display text-[3.2rem] font-extrabold leading-none tracking-[-0.05em] text-outline-light sm:text-[6.5rem] lg:text-[8.5rem]"
        >
          GIBEI FSH UIN JAKARTA
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>{global.copyrightText}</p>
          <p className="text-slate-500">
            Prototipe UI/UX • Bukan publikasi resmi universitas sebelum disahkan.
          </p>
        </div>
      </div>
    </footer>
  );
}
