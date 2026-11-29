import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { GlobalContent } from '../types/content';

interface NavbarProps {
  global: GlobalContent;
  logoPath: string;
  logoAlt: string;
  onQuickContactClick: (topic?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Program', href: '#programs' },
  { label: 'Galeri', href: '#gallery' },
  { label: 'Struktur', href: '#leadership' },
  { label: 'Mitra', href: '#partners' },
  { label: 'Kontak', href: '#contact' },
];

const DECORATIVE_PILLARS = [
  'Literasi Pasar Modal',
  'Inklusif Non-Ekonomi',
  'Perspektif Syariah & Hukum',
  'Riset & Kolaborasi Kampus',
];

export function Navbar({ global, logoPath, logoAlt, onQuickContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Subtle top decorative literacy strip inspired by financial media headers (no fake market data) */}
      <div className="border-b border-slate-800 bg-[#1E293B] text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 overflow-x-auto">
            <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-[#B91C1C]" aria-hidden="true" />
              {global.shortName}
            </span>
            <span className="hidden text-slate-500 sm:inline" aria-hidden="true">
              |
            </span>
            <div className="hidden items-center gap-4 md:flex">
              {DECORATIVE_PILLARS.map((pillar, idx) => (
                <span key={pillar} className="inline-flex items-center gap-1.5 text-slate-300">
                  <svg
                    width="22"
                    height="10"
                    viewBox="0 0 22 10"
                    fill="none"
                    aria-hidden="true"
                    className="text-red-400"
                  >
                    <path
                      d={
                        idx % 2 === 0
                          ? 'M1 8L6 5L11 6.5L16 2.5L21 1'
                          : 'M1 7L7 7.5L12 3.5L17 4.5L21 1.5'
                      }
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          {global.prototypeNotice ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-200">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" aria-hidden="true" />
              Prototipe UI/UX Tahap Awal
            </span>
          ) : null}
        </div>
      </div>

      {/* Main sticky navigation bar */}
      <nav
        aria-label="Navigasi utama"
        className="border-b border-slate-200/90 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="flex min-w-0 items-center gap-3 rounded-lg py-1 pr-2 transition hover:opacity-90"
          >
            <img
              src={logoPath}
              alt={logoAlt}
              className="h-10 w-10 shrink-0 rounded-lg border border-slate-200 bg-white object-contain p-0.5"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-extrabold tracking-tight text-[#1E293B] sm:text-base">
                {global.shortName}
              </p>
              <p className="truncate text-[11px] font-medium text-slate-500">
                FSH UIN Syarif Hidayatullah Jakarta
              </p>
            </div>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-[#7A0000]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onQuickContactClick()}
              className="hidden cursor-pointer items-center gap-1.5 rounded-xl bg-[#7A0000] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#B91C1C] hover:shadow-md sm:inline-flex"
            >
              {global.navCtaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1E293B] transition hover:bg-slate-50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileOpen ? (
          <div
            id="mobile-navigation"
            className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-red-50 hover:text-[#7A0000]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onQuickContactClick();
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#7A0000] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#B91C1C]"
              >
                {global.navCtaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
