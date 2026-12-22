import { useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { EconomySimulatorSection } from './components/EconomySimulatorSection';
import { ServicesShowcaseSection } from './components/ServicesShowcaseSection';
import { DifferentiatorsSection } from './components/DifferentiatorsSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsGallerySection } from './components/ProjectsGallerySection';
import { QuoteSection } from './components/QuoteSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { LightboxModal, PrivacyModal } from './components/Modals';
import { FORM_SERVICE_OPTIONS, type GalleryItem } from './data/content';

export default function App() {
  const [selectedBracketId, setSelectedBracketId] = useState('450-650');
  const [preselectedService, setPreselectedService] = useState<string>(FORM_SERVICE_OPTIONS[0]);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConsultService = (serviceValue: string) => {
    setPreselectedService(serviceValue);
    scrollToSection('simulacao');
  };

  return (
    <div className="relative min-h-screen bg-[#040A16] text-[#0A1120]">
      <AmbientBackground />
      <Header onSimulateClick={() => scrollToSection('economia')} />

      <main className="relative z-10">
        <HeroSection />

        <EconomySimulatorSection
          selectedBracketId={selectedBracketId}
          onSelectBracket={setSelectedBracketId}
          onProceedToForm={() => scrollToSection('simulacao')}
        />

        <ServicesShowcaseSection onConsultService={handleConsultService} />

        <DifferentiatorsSection />

        <AboutSection />

        <ProjectsGallerySection onOpenLightbox={(item) => setLightboxItem(item)} />

        <QuoteSection
          selectedBracketId={selectedBracketId}
          onSelectBracketId={setSelectedBracketId}
          preselectedService={preselectedService}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />

        <FinalCtaAndFooter
          onSimulateClick={() => scrollToSection('economia')}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onSelect={(item) => setLightboxItem(item)}
      />
    </div>
  );
}
