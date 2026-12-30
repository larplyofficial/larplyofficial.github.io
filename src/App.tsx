import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ModulesSection } from './components/ModulesSection';
import { FooterSection } from './components/FooterSection';
import { DownloadModal } from './components/DownloadModal';

export default function App() {
  const [downloadOpen, setDownloadOpen] = useState(false);

  const openDownload = () => setDownloadOpen(true);
  const closeDownload = () => setDownloadOpen(false);

  return (
    <MotionConfig reducedMotion="user">
      <main
        className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
        style={{ overflowX: 'clip' }}
      >
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <FeaturesSection />
        <ModulesSection />
        <FooterSection onOpenDownload={openDownload} />
        <DownloadModal open={downloadOpen} onClose={closeDownload} />
      </main>
    </MotionConfig>
  );
}
