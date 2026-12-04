import type { PartnerItem } from '../types/content';
import { Reveal } from './Reveal';

interface PartnersSectionProps {
  ecosystem: PartnerItem[];
  securitiesOrPartners: PartnerItem[];
}

function LogoItem({ partner, sizeClass }: { partner: PartnerItem; sizeClass: string }) {
  const img = (
    <img
      src={partner.imagePath}
      alt={partner.imageAlt}
      title={partner.name}
      width={220}
      height={72}
      loading="lazy"
      className={`${sizeClass} w-auto object-contain transition duration-200 hover:scale-105`}
    />
  );

  if (partner.websiteUrl) {
    return (
      <a
        href={partner.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={partner.name}
        className="inline-flex min-h-[44px] items-center justify-center p-2 opacity-90 transition hover:opacity-100"
      >
        {img}
      </a>
    );
  }

  return (
    <div className="inline-flex items-center justify-center p-2 opacity-95">
      {img}
    </div>
  );
}

export function PartnersSection({ ecosystem, securitiesOrPartners }: PartnersSectionProps) {
  return (
    <section
      id="partners"
      className="border-b border-[#1E293B]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#7A0000]">
              08 // EKOSISTEM &amp; MITRA
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#1E293B] sm:text-5xl">
              Ekosistem &amp; Mitra.
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#1E293B]/65 sm:text-sm">
              Slot visual institusi ekosistem pasar modal dan mitra (aset placeholder kecuali logo resmi GIBEI).
            </p>
          </div>

          {/* Tier 1: Ekosistem Pasar Modal — Clean Pure Logo Showcase */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14">
            {ecosystem.map((partner) => (
              <LogoItem
                key={partner.id}
                partner={partner}
                sizeClass="h-12 sm:h-16"
              />
            ))}
          </div>

          {/* Tier 2: Sekuritas / Mitra Organisasi (Terpisah & Perlu Konfirmasi) */}
          {securitiesOrPartners.length > 0 ? (
            <div className="mt-12 border-t border-[#1E293B]/10 pt-10 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1E293B]/50">
                Sekuritas / Mitra (Status Perlu Konfirmasi)
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
                {securitiesOrPartners.map((partner) => (
                  <LogoItem
                    key={partner.id}
                    partner={partner}
                    sizeClass="h-11 sm:h-14"
                  />
                ))}
              </div>
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
