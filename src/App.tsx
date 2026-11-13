import { AboutSection } from './components/AboutSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { FounderSection } from './components/FounderSection';
import { HeroSection } from './components/HeroSection';
import { MobileFloatingJoin } from './components/MobileFloatingJoin';
import { Navbar } from './components/Navbar';
import { OpportunitiesSection } from './components/OpportunitiesSection';
import { PlatformDiscoverySection } from './components/PlatformDiscoverySection';
import { RoadmapSection } from './components/RoadmapSection';
import { WhyPiomixSection } from './components/WhyPiomixSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070A12] text-[#F4F7FC] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <OpportunitiesSection />
        <PlatformDiscoverySection />
        <RoadmapSection />
        <WhyPiomixSection />
        <FounderSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <MobileFloatingJoin />
    </div>
  );
}
