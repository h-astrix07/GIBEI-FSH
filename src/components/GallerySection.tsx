import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Maximize2, X } from 'lucide-react';
import type { GalleryItem } from '../types/content';
import { DraftBadge } from './DraftBadge';
import { Reveal } from './Reveal';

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

  const featured = filteredItems[0];
  const secondary = filteredItems[1];
  const supporting = filteredItems.slice(2);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#1E293B]/15 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#7A0000]">
                06 // GALERI &amp; DOKUMENTASI
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#1E293B] sm:text-5xl">
                Cerita di Balik Kegiatan.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1E293B]/75 sm:text-base">
                Etalase dokumentasi seminar, Sekolah Pasar Modal, kunjungan institusi, dan rapat kerja. Seluruh slot gambar dikelola melalui sheet <code className="font-semibold text-[#1E293B]">GALLERY</code> &amp; <code className="font-semibold text-[#1E293B]">ASSETS</code>.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter kategori galeri"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] cursor-pointer rounded-full px-4 text-xs font-bold uppercase tracking-wider transition duration-150 ${
                    activeCategory === cat
                      ? 'bg-[#14181F] text-white'
                      : 'border border-[#1E293B]/20 bg-[#F3F0EA]/60 text-[#1E293B]/80 hover:border-[#7A0000] hover:text-[#7A0000]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Editorial Collage with Overlapping Caption Plate */}
          {filteredItems.length > 0 ? (
            <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
              {/* Featured Left Collage + Overlapping Dark Plate */}
              {featured ? (
                <article className={filteredItems.length === 1 ? 'lg:col-span-12' : 'lg:col-span-7'}>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(featured)}
                    aria-label={`Perbesar pratinjau ${featured.title}`}
                    className="group relative block aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#1E293B]/10 bg-[#F3F0EA] text-left"
                  >
                    <img
                      src={featured.imagePath}
                      alt={featured.imageAlt}
                      width={640}
                      height={420}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#7A0000] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      {featured.category}
                    </span>
                    <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1E293B] shadow-md transition-transform duration-200 group-hover:scale-105">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  {/* Overlapping Dark Editorial Caption Plate */}
                  <div className="relative z-10 mt-4 rounded-2xl bg-[#14181F] p-5 text-white shadow-xl sm:-mt-12 sm:ml-6 sm:mr-10 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-400">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        {featured.dateLabel}
                      </span>
                      <DraftBadge status={featured.status} label="Placeholder" />
                    </div>
                    <h3 className="mt-2 font-display text-xl font-extrabold text-white sm:text-2xl">
                      {featured.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {featured.description}
                    </p>
                  </div>
                </article>
              ) : null}

              {/* Right Column: Wide Frame + Offset Supporting Pair */}
              {secondary ? (
                <div className="space-y-8 lg:col-span-5">
                  <article>
                    <button
                      type="button"
                      onClick={() => setPreviewItem(secondary)}
                      aria-label={`Perbesar pratinjau ${secondary.title}`}
                      className="group relative block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#1E293B]/10 bg-[#F3F0EA] text-left"
                    >
                      <img
                        src={secondary.imagePath}
                        alt={secondary.imageAlt}
                        width={640}
                        height={420}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-[#14181F]/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                        {secondary.category}
                      </span>
                      <span className="absolute bottom-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1E293B] shadow-md transition-transform duration-200 group-hover:scale-105">
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-extrabold text-[#1E293B]">
                        {secondary.title}
                      </h3>
                      <DraftBadge status={secondary.status} label="Placeholder" />
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#1E293B]/75">
                      {secondary.caption}
                    </p>
                  </article>

                  {supporting.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 border-t border-[#1E293B]/15 pt-6 sm:grid-cols-2">
                      {supporting.map((item, idx) => (
                        <article key={item.id} className={idx === 1 ? 'sm:mt-6' : ''}>
                          <button
                            type="button"
                            onClick={() => setPreviewItem(item)}
                            aria-label={`Perbesar pratinjau ${item.title}`}
                            className={`group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-[#1E293B]/10 bg-[#F3F0EA] text-left ${
                              idx === 0 ? 'aspect-[4/4.3]' : 'aspect-[4/3]'
                            }`}
                          >
                            <img
                              src={item.imagePath}
                              alt={item.imageAlt}
                              width={640}
                              height={420}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#1E293B] shadow-sm">
                              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          </button>
                          <p className="mt-2.5 text-[11px] font-extrabold uppercase tracking-wider text-[#7A0000]">
                            {item.category}
                          </p>
                          <h3 className="mt-0.5 font-display text-sm font-extrabold text-[#1E293B]">
                            {item.title}
                          </h3>
                        </article>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}
        </Reveal>
      </div>

      {/* Lightbox preview modal */}
      {previewItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D11]/85 p-4 backdrop-blur-xs"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              aria-label="Tutup pratinjau galeri"
              className="absolute right-4 top-4 z-10 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-white text-[#1E293B] shadow-md transition hover:bg-[#F3F0EA]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#F3F0EA]">
              <img
                src={previewItem.imagePath}
                alt={previewItem.imageAlt}
                width={640}
                height={420}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#7A0000]">
                  {previewItem.category}
                </span>
                <DraftBadge status={previewItem.status} />
              </div>
              <h3
                id="gallery-modal-title"
                className="mt-2 font-display text-2xl font-extrabold text-[#1E293B]"
              >
                {previewItem.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#1E293B]/60">
                {previewItem.caption}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#1E293B]/80">
                {previewItem.description}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
