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
    <section id="contact" className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: FAQ */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7A0000]">
              08 • Pertanyaan Umum (FAQ)
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-3xl">
              Informasi Dasar untuk Pemula &amp; Mitra
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Pertanyaan yang paling sering diajukan oleh mahasiswa baru dan calon mitra kolaborasi.
            </p>

            <div className="mt-6 space-y-3">
              {faqItems.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A0000]">
                            {item.category}
                          </span>
                          <DraftBadge status={item.status} label="Draft" />
                        </div>
                        <span className="block font-display text-sm font-bold text-[#1E293B] sm:text-base">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#7A0000]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen ? (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="border-t border-slate-100 bg-[#F8FAFC]/60 px-5 py-4 text-sm leading-relaxed text-slate-600"
                      >
                        {item.answer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Contact Channels + Quick Inquiry Builder */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7A0000]">
              09 • Kontak &amp; Narahubung
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-3xl">
              Terhubung dengan GIBEI FSH
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Seluruh tautan WhatsApp, media sosial, dan lokasi dikelola dari sheet <code className="font-semibold text-[#1E293B]">CONTACT</code> di Excel. Tautan yang belum diisi tidak disamarkan sebagai nomor/akun aktif.
            </p>

            {/* Channels Card */}
            <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              {/* WhatsApp Status Block */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-[#1E293B]">
                        {whatsapp?.label || 'WhatsApp Narahubung'}
                      </p>
                      <DraftBadge status={whatsapp?.status ?? 'DRAFT'} label="Draft" />
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {whatsapp?.value || 'Belum dikonfigurasi di Excel'}
                    </p>
                  </div>
                </div>

                {hasActiveWhatsapp && whatsapp?.url ? (
                  <a
                    href={whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
                  >
                    Chat WhatsApp
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-500">
                    Link belum aktif
                  </span>
                )}
              </div>

              {/* Social & Location grid */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {socialKeys.map((key) => {
                  const channel = contact[key];
                  if (!channel) return null;
                  const active = isValidExternalUrl(channel.url);
                  const Icon = key === 'email' ? Mail : Share2;

                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E293B]">
                          <Icon className="h-3.5 w-3.5 text-[#7A0000]" aria-hidden="true" />
                          <span>{channel.label}</span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-500">{channel.value}</p>
                      </div>

                      {active ? (
                        <a
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Buka ${channel.label}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1.5 text-[11px] font-semibold text-[#7A0000] transition hover:bg-[#7A0000] hover:text-white"
                        >
                          Buka
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="shrink-0 rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-500">
                          Kosong
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Location */}
              {contact.location ? (
                <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs text-slate-600">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7A0000]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1E293B]">{contact.location.label}</p>
                    <p className="mt-0.5 leading-relaxed">{contact.location.value}</p>
                  </div>
                </div>
              ) : null}

              {/* Quick Inquiry / Consultation Form */}
              <form onSubmit={handleInquirySubmit} className="mt-6 border-t border-slate-200 pt-5">
                <h3 className="font-display text-base font-bold text-[#1E293B]">
                  {hasActiveWhatsapp
                    ? 'Formulir Pesan Cepat ke WhatsApp'
                    : 'Simulasi Pesan Konsultasi & Kolaborasi'}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {hasActiveWhatsapp
                    ? 'Lengkapi detail singkat di bawah untuk langsung membuka chat WhatsApp dengan pesan terformat.'
                    : 'Karena nomor WhatsApp resmi belum diisi di Excel, formulir ini membuat pratinjau pesan yang siap disalin.'}
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inq-name" className="block text-xs font-semibold text-slate-700">
                      Nama Lengkap
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Contoh: Nadia Pratama"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-sm text-[#1E293B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-org" className="block text-xs font-semibold text-slate-700">
                      Jurusan / Instansi Mitra
                    </label>
                    <input
                      id="inq-org"
                      type="text"
                      value={senderOrg}
                      onChange={(e) => setSenderOrg(e.target.value)}
                      placeholder="Contoh: Ilmu Hukum / Mitra"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-sm text-[#1E293B]"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label htmlFor="inq-topic" className="block text-xs font-semibold text-slate-700">
                    Topik Keperluan
                  </label>
                  <select
                    id="inq-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-sm text-[#1E293B]"
                  >
                    {!TOPIC_OPTIONS.includes(topic) ? <option value={topic}>{topic}</option> : null}
                    {TOPIC_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-3">
                  <label htmlFor="inq-message" className="block text-xs font-semibold text-slate-700">
                    Pesan Singkat
                  </label>
                  <textarea
                    id="inq-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pertanyaan seputar SPM, rekrutmen, atau rencana kolaborasi..."
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-sm text-[#1E293B]"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7A0000] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B91C1C]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {hasActiveWhatsapp ? 'Kirim via WhatsApp' : 'Buat Pratinjau Pesan'}
                  </button>
                </div>

                {previewText ? (
                  <div className="mt-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#1E293B]">
                        Pratinjau Pesan Siap Kirim
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyPreview}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#1E293B] transition hover:bg-slate-50"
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
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-600">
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
