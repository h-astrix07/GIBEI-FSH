import { AlertCircle, ExternalLink, Landmark, Shield } from 'lucide-react';
import type { PartnerItem } from '../types/content';
import { DraftBadge } from './DraftBadge';

interface PartnersSectionProps {
  ecosystem: PartnerItem[];
  securitiesOrPartners: PartnerItem[];
}

function PartnerCard({ partner, isSecondaryGroup }: { partner: PartnerItem; isSecondaryGroup?: boolean }) {
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl p-5 transition duration-200 hover:shadow-sm ${
        isSecondaryGroup
          ? 'border-2 border-dashed border-amber-300 bg-amber-50/40'
          : 'border border-slate-200 bg-[#F8FAFC] hover:border-[#7A0000]/30 hover:bg-white'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {isSecondaryGroup ? 'Sekuritas / Mitra' : 'Ekosistem Pasar Modal'}
          </span>
          <DraftBadge status={partner.status} label="Draft" />
        </div>

        <div className="mt-4 flex h-20 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
          <img
            src={partner.imagePath}
            alt={partner.imageAlt}
            loading="lazy"
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <h4 className="mt-4 font-display text-sm font-bold text-[#1E293B] sm:text-base">
          {partner.name}
        </h4>

        {partner.roleDescription ? (
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            {partner.roleDescription}
          </p>
        ) : null}
      </div>

      <div className="mt-4 space-y-2 border-t border-slate-200/80 pt-3">
        {partner.verificationNote ? (
          <p className="flex items-start gap-1.5 text-[11px] leading-snug text-amber-800">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{partner.verificationNote}</span>
          </p>
        ) : null}

        {partner.websiteUrl ? (
          <a
            href={partner.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A0000] hover:underline"
          >
            Kunjungi Situs
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function PartnersSection({ ecosystem, securitiesOrPartners }: PartnersSectionProps) {
  return (
    <section id="partners" className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#7A0000]">
            07 • Mitra &amp; Ekosistem
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
            Ekosistem Pasar Modal &amp; Mitra Organisasi
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Institusi ekosistem pasar modal dipisahkan secara tegas dari perusahaan sekuritas atau mitra organisasi. Seluruh logo saat ini berupa slot placeholder dan tidak mengklaim pengesahan resmi sebelum dikonfirmasi.
          </p>
        </div>

        {/* Group 1: Ekosistem Pasar Modal */}
        <div className="mt-10">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-[#7A0000]">
              <Landmark className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg font-bold text-[#1E293B]">
              A. Institusi Ekosistem Pasar Modal
            </h3>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ecosystem.map((partner) => (
              <PartnerCard key={partner.id} partner={partner} />
            ))}
          </div>
        </div>

        {/* Group 2: Perusahaan Sekuritas / Mitra Organisasi */}
        {securitiesOrPartners.length > 0 ? (
          <div className="mt-12">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-800">
                <Shield className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[#1E293B]">
                  B. Perusahaan Sekuritas / Mitra Organisasi
                </h3>
                <p className="text-xs text-slate-500">
                  Entitas di bawah ini masih berstatus draft dan memerlukan konfirmasi nama resmi serta status kemitraan.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {securitiesOrPartners.map((partner) => (
                <PartnerCard key={partner.id} partner={partner} isSecondaryGroup />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
