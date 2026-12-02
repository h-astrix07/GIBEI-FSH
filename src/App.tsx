import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { getSiteContent } from './data/useSiteContent';
import { Navbar } from './components/Navbar';
import { BrandIntro } from './components/BrandIntro';
import { HeroSection } from './components/HeroSection';
import { BrandStatementSection } from './components/BrandStatementSection';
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
  const logoPath = brandLogoAsset?.filePath || '/assets/brand/gibei-logo.png';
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
    <div className="min-h-screen bg-[#0B0D11] text-[#1E293B] overflow-x-clip">
      <BrandIntro
        logoPath={logoPath}
        logoAlt={logoAlt}
        siteName={content.global.siteName}
        institutionName={content.global.institutionName}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#7A0000] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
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

        <BrandStatementSection />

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
        onQuickContactClick={handleQuickContactClick}
      />

      {/* Floating WhatsApp / Contact Action (44px+ touch target) */}
      {hasActiveWhatsapp ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hubungi GIBEI FSH melalui WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-emerald-700 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-800"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={() => handleQuickContactClick('Informasi Umum GIBEI FSH')}
          aria-label="Buka bagian kontak dan pratinjau pesan WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#7A0000] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-[#B91C1C]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Tanya Pengurus</span>
        </button>
      )}
    </div>
  );
}

export default App;
