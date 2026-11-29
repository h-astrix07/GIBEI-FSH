import { ExternalLink, FileSpreadsheet } from 'lucide-react';
import type { ContactChannel, GlobalContent } from '../types/content';

interface FooterProps {
  global: GlobalContent;
  contact: Record<string, ContactChannel>;
  logoPath: string;
  logoAlt: string;
  contentSource: 'excel' | 'fallback';
}

const FOOTER_LINKS = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Program', href: '#programs' },
  { label: 'Galeri', href: '#gallery' },
  { label: 'Struktur', href: '#leadership' },
  { label: 'Mitra', href: '#partners' },
  { label: 'Kontak', href: '#contact' },
];

export function Footer({ global, contact, logoPath, logoAlt, contentSource }: FooterProps) {
  const socialKeys = ['whatsapp', 'instagram', 'tiktok', 'linkedin'] as const;

  return (
    <footer className="bg-[#1E293B] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={logoPath}
                alt={logoAlt}
                loading="lazy"
                className="h-11 w-11 rounded-xl bg-white object-contain p-1"
              />
              <div>
                <p className="font-display text-base font-extrabold text-white">
                  {global.siteName}
                </p>
                <p className="text-xs text-slate-400">{global.institutionName}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {global.footerDescription}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 text-[11px] font-medium text-slate-300">
              <FileSpreadsheet className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              Sumber Konten: {contentSource === 'excel' ? 'content-manager.xlsx' : 'Fallback'}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Navigasi
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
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
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-red-500 hover:bg-[#7A0000]"
                    >
                      {item.label}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  );
                }

                return (
                  <span
                    key={key}
                    className="inline-flex items-center rounded-lg border border-slate-700/80 bg-slate-800/40 px-3 py-1.5 text-xs text-slate-400"
                    title="Tautan belum diisi di Excel"
                  >
                    {item.label}: Belum ditautkan
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>{global.copyrightText}</p>
          <p className="text-slate-500">
            Prototipe UI/UX • Bukan publikasi resmi universitas sebelum disahkan.
          </p>
        </div>
      </div>
    </footer>
  );
}
