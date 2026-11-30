import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useActiveSection } from '../hooks/useInView';
import type { GlobalContent } from '../types/content';

interface NavbarProps {
  global: GlobalContent;
  logoPath: string;
  logoAlt: string;
  onQuickContactClick: (topic?: string) => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'Tentang', href: '#about' },
  { id: 'programs', label: 'Program', href: '#programs' },
  { id: 'simulator', label: 'Simulasi', href: '#simulator' },
  { id: 'gallery', label: 'Galeri', href: '#gallery' },
  { id: 'leadership', label: 'Struktur', href: '#leadership' },
  { id: 'partners', label: 'Mitra', href: '#partners' },
  { id: 'contact', label: 'Kontak', href: '#contact' },
];

const TRACKED_IDS = ['hero', 'about', 'highlights', 'programs', 'simulator', 'gallery', 'leadership', 'partners', 'contact'];

export function Navbar({ global, logoPath, logoAlt, onQuickContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(TRACKED_IDS);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0B0D11]/90 backdrop-blur-md">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8"
      >
        <a
          href="#hero"
          className="flex min-h-[44px] min-w-0 items-center gap-3 pr-2 transition-opacity duration-200 hover:opacity-85"
        >
          <img
            src={logoPath}
            alt={logoAlt}
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 rounded-lg border border-white/15 bg-white object-contain p-0.5 sm:h-10 sm:w-10"
          />
          <div className="min-w-0">
            <span className="block truncate font-display text-sm font-extrabold uppercase tracking-tight text-white sm:text-base">
              {global.shortName}
            </span>
            <span className="block truncate text-[10px] font-bold uppercase tracking-[0.16em] text-red-400">
              FSH • UIN Jakarta
            </span>
          </div>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative inline-flex min-h-[44px] items-center gap-1.5 px-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
                  ) : null}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onQuickContactClick()}
            className="group hidden min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#7A0000] px-5 text-xs font-bold uppercase tracking-wider text-white transition duration-200 hover:bg-[#B91C1C] sm:inline-flex"
          >
            {global.navCtaLabel}
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors duration-200 hover:border-red-400 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#0B0D11] px-4 pb-6 pt-3 shadow-2xl lg:hidden"
        >
          <ul className="divide-y divide-white/10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[48px] items-center justify-between py-2 font-display text-base font-bold transition-colors duration-150 ${
                      isActive ? 'text-red-400' : 'text-white hover:text-red-400'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-red-400" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onQuickContactClick();
              }}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#7A0000] px-5 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#B91C1C]"
            >
              {global.navCtaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
