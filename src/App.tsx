import { MotionConfig } from 'framer-motion';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ModulesSection } from './components/ModulesSection';
import { FooterSection } from './components/FooterSection';

export default function App() {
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
        <FooterSection />
      </main>
    </MotionConfig>
  );
}
