import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { getSiteContent } from './data/useSiteContent';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { HighlightsSection } from './components/HighlightsSection';
import { ProgramsSection } from './components/ProgramsSection';
import { DepositCalculator } from './components/DepositCalculator';
import { GallerySection } from './components/GallerySection';
import { LeadershipSection } from './components/LeadershipSection';
import { PartnersSection } from './components/PartnersSection';
import { FaqContactSection } from './components/FaqContactSection';
import { Footer } from './components/Footer';

export function App() {
  const content = getSiteContent();
  const [selectedTopic, setSelectedTopic] = useState<string>('');

  const brandLogoAsset = content.assets.brand_logo;
  const logoPath = brandLogoAsset?.filePath || '/assets/brand/gibei-logo.svg';
  const logoAlt = brandLogoAsset?.altText || 'Logo GIBEI FSH UIN Jakarta';

  useEffect(() => {
    document.title = content.global.seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', content.global.seoDescription);
    }
  }, [content.global.seoTitle, content.global.seoDescription]);

  const handleQuickContactClick = (topic?: string) => {
    if (topic) {
      setSelectedTopic(topic);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const whatsappUrl = content.contact.whatsapp?.url?.trim() || '';
  const hasActiveWhatsapp = /^https?:\/\//i.test(whatsappUrl);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#7A0000] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>

      <Navbar
        global={content.global}
        logoPath={logoPath}
        logoAlt={logoAlt}
        onQuickContactClick={handleQuickContactClick}
      />

      <main id="main-content">
        <HeroSection
          global={content.global}
          hero={content.hero}
          logoPath={logoPath}
          onQuickContactClick={handleQuickContactClick}
        />

        <AboutSection items={content.about} />

        <HighlightsSection items={content.highlights} />

        <ProgramsSection
          programs={content.programs}
          onQuickContactClick={handleQuickContactClick}
        />

        <DepositCalculator />

        <GallerySection items={content.gallery} />

        <LeadershipSection
          director={content.leadership.director}
          divisions={content.leadership.divisions}
        />

        <PartnersSection
          ecosystem={content.partners.ecosystem}
          securitiesOrPartners={content.partners.securitiesOrPartners}
        />

        <FaqContactSection
          faqItems={content.faq}
          contact={content.contact}
          selectedTopic={selectedTopic}
        />
      </main>

      <Footer
        global={content.global}
        contact={content.contact}
        logoPath={logoPath}
        logoAlt={logoAlt}
        contentSource={content.meta.source}
      />

      {/* Floating WhatsApp Action: opens live WhatsApp if configured in Excel, or navigates to inquiry builder */}
      {hasActiveWhatsapp ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hubungi GIBEI FSH melalui WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-3 text-xs font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-800 sm:text-sm"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp Pengurus</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={() => handleQuickContactClick('Informasi Umum GIBEI FSH')}
          aria-label="Buka bagian kontak dan simulasi pesan WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#7A0000] px-4 py-3 text-xs font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#B91C1C] sm:text-sm"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Tanya Pengurus</span>
        </button>
      )}
    </div>
  );
}

export default App;
