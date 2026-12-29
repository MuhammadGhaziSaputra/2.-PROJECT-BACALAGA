import { useState } from 'react';
import { type Language, SITE_CONFIG } from './data/landingContent';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CaraKerjaAndBento } from './components/CaraKerjaAndBento';
import { InteractivePreview } from './components/InteractivePreview';
import { PrototypeGallery } from './components/PrototypeGallery';
import { ConversionAndFaq } from './components/ConversionAndFaq';
import { Footer } from './components/Footer';

export function App() {
  const [lang, setLang] = useState<Language>('id');

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F2E8] text-[#17231B]">
      <Navbar lang={lang} onToggleLang={setLang} />

      <main className="flex-1">
        <Hero lang={lang} />
        <CaraKerjaAndBento lang={lang} />
        {SITE_CONFIG.sectionsEnabled.interactivePreview && (
          <InteractivePreview lang={lang} />
        )}
        {SITE_CONFIG.sectionsEnabled.prototypeGallery && <PrototypeGallery lang={lang} />}
        <ConversionAndFaq lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}

export default App;
