import { useState, useRef } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import LiveAnalytics from '@/components/LiveAnalytics';
import StartupExplorer from '@/components/StartupExplorer';
import ResearchSection from '@/components/ResearchSection';
import Footer from '@/components/Footer';

const Index = () => {
  const [activeSection, setActiveSection] = useState('home');
  
  const dashboardRef = useRef<HTMLDivElement>(null);
  const explorerRef = useRef<HTMLDivElement>(null);
  const researchRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    
    const scrollToRef = (ref: React.RefObject<HTMLDivElement>) => {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    switch (section) {
      case 'home':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'dashboard':
        scrollToRef(dashboardRef);
        break;
      case 'explorer':
        scrollToRef(explorerRef);
        break;
      case 'research':
        scrollToRef(researchRef);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />
      
      <main>
        <HeroSection onNavigate={handleNavigate} />
        
        <div ref={dashboardRef}>
          <LiveAnalytics />
        </div>
        
        <div ref={explorerRef}>
          <StartupExplorer />
        </div>
        
        <div ref={researchRef}>
          <ResearchSection />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
