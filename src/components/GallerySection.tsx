import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import type { GalleryItem } from '../types/content';
import { DraftBadge } from './DraftBadge';

interface GallerySectionProps {
  items: GalleryItem[];
}

export function GallerySection({ items }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ['Semua', ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Semua') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="gallery" className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7A0000]">
              05 • Galeri &amp; Dokumentasi
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
              Etalase Kegiatan &amp; Ruang Arsip
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Seluruh slot dokumentasi disiapkan dengan aset placeholder konsisten dan dapat diganti langsung melalui sheet <code className="font-semibold text-[#1E293B]">GALLERY</code> &amp; <code className="font-semibold text-[#1E293B]">ASSETS</code> di Excel.
            </p>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori galeri">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? 'bg-[#7A0000] text-white shadow-xs'
                    : 'border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-[#7A0000]/40 hover:text-[#7A0000]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAFC] transition duration-200 hover:border-[#7A0000]/30 hover:bg-white hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setPreviewItem(item)}
                className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-slate-100 text-left"
                aria-label={`Perbesar pratinjau ${item.title}`}
              >
                <img
                  src={item.imagePath}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1E293B] shadow-xs">
                    <ImageIcon className="h-3 w-3 text-[#7A0000]" aria-hidden="true" />
                    {item.category}
                  </span>
                  {item.isPlaceholder ? (
                    <span className="rounded-full bg-[#1E293B]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                      Placeholder Visual
                    </span>
                  ) : null}
                </div>
                <span className="absolute bottom-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-[#1E293B] opacity-0 shadow-xs transition group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <CalendarDays className="h-3.5 w-3.5 text-[#7A0000]" aria-hidden="true" />
                    {item.dateLabel}
                  </span>
                  <DraftBadge status={item.status} label="Draft" />
                </div>

                <h3 className="mt-2.5 font-display text-lg font-bold text-[#1E293B]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#7A0000]">{item.caption}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox preview modal */}
      {previewItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-xs"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              aria-label="Tutup pratinjau galeri"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/95 text-[#1E293B] shadow-sm transition hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/10] w-full bg-slate-100">
              <img
                src={previewItem.imagePath}
                alt={previewItem.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-red-50 px-3 py-0.5 text-xs font-semibold text-[#7A0000]">
                  {previewItem.category}
                </span>
                <DraftBadge status={previewItem.status} />
              </div>
              <h3
                id="gallery-modal-title"
                className="mt-3 font-display text-xl font-bold text-[#1E293B]"
              >
                {previewItem.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-slate-500">{previewItem.caption}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {previewItem.description}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
