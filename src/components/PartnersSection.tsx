import { AlertCircle, ExternalLink } from 'lucide-react';
import type { PartnerItem } from '../types/content';
import { DraftBadge } from './DraftBadge';
import { Reveal } from './Reveal';

interface PartnersSectionProps {
  ecosystem: PartnerItem[];
  securitiesOrPartners: PartnerItem[];
}

export function PartnersSection({ ecosystem, securitiesOrPartners }: PartnersSectionProps) {
  return (
    <section
      id="partners"
      className="border-b border-[#1E293B]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-6 border-b border-[#1E293B]/15 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#7A0000]">
                08 // EKOSISTEM &amp; MITRA
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#1E293B] sm:text-5xl">
                Ekosistem Pasar Modal.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#1E293B]/75 lg:col-span-5">
              Institusi ekosistem pasar modal dipisahkan dari perusahaan sekuritas atau mitra organisasi. Seluruh logo saat ini berupa slot placeholder dan tidak mengklaim pengesahan resmi sebelum dikonfirmasi.
            </p>
          </div>

          {/* Group A: Ecosystem Institutions */}
          <div className="mt-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#1E293B]/60">
              A. Institusi Ekosistem Pasar Modal Indonesia
            </p>

            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {ecosystem.map((partner) => (
                <article
                  key={partner.id}
                  className="group relative flex flex-col justify-between border border-[#1E293B]/15 bg-[#F3F0EA]/35 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#7A0000] hover:bg-white"
                >
                  <div>
                    <div className="flex h-16 items-center justify-center rounded-lg bg-white p-2">
                      <img
                        src={partner.imagePath}
                        alt={partner.imageAlt}
                        width={240}
                        height={80}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <h3 className="mt-3 font-display text-sm font-extrabold text-[#1E293B]">
                      {partner.shortName}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#1E293B]/70">
                      {partner.roleDescription}
                    </p>
                  </div>

                  {partner.websiteUrl ? (
                    <a
                      href={partner.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-[#7A0000] hover:underline"
                    >
                      Situs Resmi
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </div>

          {/* Group B: Securities / Organizational Partner */}
          {securitiesOrPartners.length > 0 ? (
            <div className="mt-12 border-t border-[#1E293B]/15 pt-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#1E293B]/60">
                  B. Perusahaan Sekuritas / Mitra Organisasi (Perlu Konfirmasi)
                </p>
                <DraftBadge status="DRAFT" label="Perlu Verifikasi Resmi" />
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {securitiesOrPartners.map((partner) => (
                  <article
                    key={partner.id}
                    className="flex flex-col justify-between rounded-xl border border-dashed border-amber-400 bg-amber-50/45 p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-28 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-white p-1.5">
                        <img
                          src={partner.imagePath}
                          alt={partner.imageAlt}
                          width={240}
                          height={80}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-extrabold text-[#1E293B]">
                          {partner.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#1E293B]/75">
                          {partner.roleDescription}
                        </p>
                      </div>
                    </div>

                    {partner.verificationNote ? (
                      <p className="mt-4 flex items-start gap-1.5 border-t border-amber-200/80 pt-3 text-xs text-amber-900">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{partner.verificationNote}</span>
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
