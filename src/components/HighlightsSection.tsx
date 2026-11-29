import { BarChart3 } from 'lucide-react';
import type { HighlightItem } from '../types/content';
import { DraftBadge } from './DraftBadge';

interface HighlightsSectionProps {
  items: HighlightItem[];
}

export function HighlightsSection({ items }: HighlightsSectionProps) {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="border-b border-slate-200 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#7A0000]">
              03 • Angka &amp; Pencapaian
            </p>
            <h2
              id="highlights-heading"
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-3xl"
            >
              Ringkasan Capaian Organisasi
            </h2>
          </div>
          <p className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-medium text-slate-600">
            <BarChart3 className="h-4 w-4 text-[#7A0000]" aria-hidden="true" />
            Angka dikelola melalui sheet <code className="font-semibold text-[#1E293B]">HIGHLIGHTS</code> di Excel
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition duration-200 hover:border-[#7A0000]/30 hover:bg-white hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </span>
                  <DraftBadge status={item.status} label="Draft" />
                </div>

                <p className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
                  {item.value}
                </p>

                <p className="mt-1 text-xs font-semibold text-[#7A0000]">{item.unitNote}</p>
              </div>

              {item.description ? (
                <p className="mt-4 border-t border-slate-200/80 pt-3 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
