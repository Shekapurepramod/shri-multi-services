import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Schemes } from './components/Schemes';
import { Gallery } from './components/Gallery';
import { HowWeHelp } from './components/HowWeHelp';
import { DefFoundation } from './components/DefFoundation';
import { InquiryForm } from './components/InquiryForm';
import { ContactLocation } from './components/ContactLocation';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string>('');

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="min-h-screen overflow-x-clip bg-[#f8faff] text-slate-900">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-xl focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">
            <Hero />
            <About />
            <Services onSelectService={setPreselectedService} />
            <Schemes onAskScheme={setPreselectedService} />
            <Gallery />
            <HowWeHelp />
            <DefFoundation />
            <InquiryForm preselectedService={preselectedService} />
            <ContactLocation />
          </main>
          <Footer />
          <FloatingActions />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
