import { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Share2,
} from 'lucide-react';
import type { ContactChannel, FaqItem } from '../types/content';
import { DraftBadge } from './DraftBadge';

interface FaqContactSectionProps {
  faqItems: FaqItem[];
  contact: Record<string, ContactChannel>;
  selectedTopic: string;
}

const TOPIC_OPTIONS = [
  'Tanya Rekrutmen / Daftar SPM',
  'Kolaborasi / Lomba / Pelatihan',
  'Klinik Investasi Syariah',
  'Informasi Umum GIBEI FSH',
];

function isValidExternalUrl(url?: string): boolean {
  if (!url) return false;
  return /^(https?:\/\/|mailto:|tel:)/i.test(url.trim());
}

export function FaqContactSection({
  faqItems,
  contact,
  selectedTopic,
}: FaqContactSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqItems[0]?.id ?? null);
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [topic, setTopic] = useState(selectedTopic || TOPIC_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [previewText, setPreviewText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedTopic) {
      setTopic(selectedTopic);
    }
  }, [selectedTopic]);

  const whatsapp = contact.whatsapp;
  const hasActiveWhatsapp = isValidExternalUrl(whatsapp?.url);
  const socialKeys = ['instagram', 'tiktok', 'linkedin', 'email'] as const;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = [
      `Halo Pengurus GIBEI FSH UIN Jakarta,`,
      `Nama: ${senderName.trim() || '(Belum diisi)'}`,
      `Jurusan / Instansi: ${senderOrg.trim() || '(Belum diisi)'}`,
      `Topik: ${topic}`,
      `Pesan: ${message.trim() || 'Saya ingin mengetahui informasi lebih lanjut.'}`,
    ].join('\n');

    if (hasActiveWhatsapp && whatsapp?.url) {
      const separator = whatsapp.url.includes('?') ? '&' : '?';
      const targetUrl = `${whatsapp.url}${separator}text=${encodeURIComponent(formatted)}`;
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    setPreviewText(formatted);
    setCopied(false);
  };

  const handleCopyPreview = async () => {
    if (!previewText) return;
    try {
      await navigator.clipboard.writeText(previewText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F3F0EA] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left: Hairline Editorial FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A0000]">
              09 • Pertanyaan Umum
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#1E293B] sm:text-4xl">
              Yang Sering Ditanyakan.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#1E293B]/75">
              Jawaban ringkas untuk mahasiswa pemula maupun mitra kolaborasi eksternal.
            </p>

            <div className="mt-8 divide-y divide-[#1E293B]/15 border-y border-[#1E293B]/15">
              {faqItems.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors duration-150 hover:text-[#7A0000]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A0000]">
                            {item.category}
                          </span>
                          <DraftBadge status={item.status} label="Draft" />
                        </div>
                        <span className="mt-1 block font-display text-base font-extrabold text-[#1E293B]">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#1E293B]/60 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#7A0000]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen ? (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="pb-5 pr-6 text-sm leading-relaxed text-[#1E293B]/80"
                      >
                        {item.answer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Collaboration & Contact Studio */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A0000]">
              10 • Narahubung &amp; Kolaborasi
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#1E293B] sm:text-4xl">
              Mulai Percakapan.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#1E293B]/75">
              Seluruh tautan kontak dikelola melalui sheet <code className="font-semibold text-[#1E293B]">CONTACT</code> di Excel. Saluran yang belum diisi tidak disamarkan sebagai akun aktif.
            </p>

            {/* Contact Channel Ledger */}
            <div className="mt-8 border-t-2 border-[#1E293B] pt-6">
              <div className="flex flex-col justify-between gap-4 border-b border-[#1E293B]/15 pb-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#7A0000]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-sm font-extrabold text-[#1E293B]">
                        {whatsapp?.label || 'WhatsApp Narahubung'}
                      </p>
                      <DraftBadge status={whatsapp?.status ?? 'DRAFT'} label="Draft" />
                    </div>
                    <p className="mt-0.5 text-xs text-[#1E293B]/70">
                      {whatsapp?.value || 'Belum dikonfigurasi di Excel'}
                    </p>
                  </div>
                </div>

                {hasActiveWhatsapp && whatsapp?.url ? (
                  <a
                    href={whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-800"
                  >
                    Chat WhatsApp
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex min-h-[36px] shrink-0 items-center rounded-full border border-[#1E293B]/20 px-3.5 text-xs font-semibold text-[#1E293B]/60">
                    Link belum aktif
                  </span>
                )}
              </div>

              <div className="grid gap-4 border-b border-[#1E293B]/15 py-5 sm:grid-cols-2">
                {socialKeys.map((key) => {
                  const channel = contact[key];
                  if (!channel) return null;
                  const active = isValidExternalUrl(channel.url);
                  const Icon = key === 'email' ? Mail : Share2;

                  return (
                    <div key={key} className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E293B]">
                          <Icon className="h-3.5 w-3.5 text-[#7A0000]" aria-hidden="true" />
                          <span>{channel.label}</span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#1E293B]/65">
                          {channel.value}
                        </p>
                      </div>

                      {active ? (
                        <a
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Buka ${channel.label}`}
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-xs font-bold text-[#7A0000] hover:underline"
                        >
                          Buka
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="shrink-0 text-[11px] font-semibold text-[#1E293B]/45">
                          Belum aktif
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {contact.location ? (
                <div className="flex items-start gap-2.5 border-b border-[#1E293B]/15 py-4 text-xs text-[#1E293B]/75">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7A0000]" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-[#1E293B]">{contact.location.label}</p>
                    <p className="mt-0.5 leading-relaxed">{contact.location.value}</p>
                  </div>
                </div>
              ) : null}

              {/* Clean Inquiry Builder */}
              <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                <h3 className="font-display text-lg font-extrabold text-[#1E293B]">
                  {hasActiveWhatsapp
                    ? 'Kirim Pesan Cepat ke WhatsApp'
                    : 'Susun Pratinjau Pesan Kolaborasi / Tanya Pengurus'}
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inq-name" className="block text-xs font-bold uppercase tracking-wider text-[#1E293B]/75">
                      Nama Lengkap
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Contoh: Nadia Pratama"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#1E293B]/20 bg-white px-3.5 py-2 text-sm text-[#1E293B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-org" className="block text-xs font-bold uppercase tracking-wider text-[#1E293B]/75">
                      Jurusan / Instansi
                    </label>
                    <input
                      id="inq-org"
                      type="text"
                      value={senderOrg}
                      onChange={(e) => setSenderOrg(e.target.value)}
                      placeholder="Contoh: Ilmu Hukum / Mitra"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#1E293B]/20 bg-white px-3.5 py-2 text-sm text-[#1E293B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-topic" className="block text-xs font-bold uppercase tracking-wider text-[#1E293B]/75">
                    Topik Keperluan
                  </label>
                  <select
                    id="inq-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#1E293B]/20 bg-white px-3.5 py-2 text-sm text-[#1E293B]"
                  >
                    {!TOPIC_OPTIONS.includes(topic) ? <option value={topic}>{topic}</option> : null}
                    {TOPIC_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-message" className="block text-xs font-bold uppercase tracking-wider text-[#1E293B]/75">
                    Pesan Singkat
                  </label>
                  <textarea
                    id="inq-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pertanyaan seputar SPM, rekrutmen, atau rencana kolaborasi..."
                    className="mt-1.5 w-full rounded-xl border border-[#1E293B]/20 bg-white px-3.5 py-2.5 text-sm text-[#1E293B]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#1E293B] px-7 text-xs font-bold uppercase tracking-wider text-white transition duration-200 hover:bg-[#7A0000]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {hasActiveWhatsapp ? 'Kirim via WhatsApp' : 'Buat Pratinjau Pesan'}
                </button>

                {previewText ? (
                  <div className="rounded-xl border border-[#1E293B]/15 bg-white p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1E293B]">
                        Pratinjau Pesan
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyPreview}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#1E293B]/20 px-3 text-xs font-bold text-[#1E293B] transition hover:border-[#7A0000] hover:text-[#7A0000]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            Tersalin
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Salin Pesan
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#1E293B]/75">
                      {previewText}
                    </pre>
                  </div>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
