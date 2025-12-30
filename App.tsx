import React, { useState } from 'react';
import { Header } from './components/Header';
import { ChatWidget } from './components/ChatWidget';
import { VideoModal } from './components/VideoModal';

// Section Components
import { HeroSection } from './components/sections/HeroSection';
import { VisionSection } from './components/sections/VisionSection';
import { EnvironmentSection } from './components/sections/EnvironmentSection';
import { EconomySection } from './components/sections/EconomySection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ResourcesSection } from './components/sections/ResourcesSection';
import { TechnologySection } from './components/sections/TechnologySection';
import { HumanResourcesSection } from './components/sections/HumanResourcesSection';
import { InfrastructureSection } from './components/sections/InfrastructureSection';
import { PartnersSection } from './components/sections/PartnersSection';
import { NewsSection } from './components/sections/NewsSection';
import { ContactSection } from './components/sections/ContactSection';

function App() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div className="min-h-screen relative font-sans scroll-smooth">
      <Header />
      
      {/* Hero Section */}
      <HeroSection onOpenVideo={() => setIsVideoOpen(true)} />

      {/* Video Modal */}
      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />

      {/* Vision & Mission / Video Highlights */}
      <VisionSection onOpenVideo={() => setIsVideoOpen(true)} />

      {/* 1. MOI TRUONG DAU TU (Investment Environment) */}
      <EnvironmentSection />

      {/* 2. KINH TE (Economy) */}
      <EconomySection />

      {/* NEW: PROJECTS SECTION */}
      <ProjectsSection />

      {/* 3. TAI NGUYEN THIEN NHIEN (Natural Resources) */}
      <ResourcesSection />

      {/* 4. CONG NGHE (Technology) */}
      <TechnologySection />

      {/* 5. NGUON NHAN LUC (Human Resources) */}
      <HumanResourcesSection />

      {/* 6. CO SO HA TANG (Infrastructure) */}
      <InfrastructureSection />
      
      {/* NEW: STRATEGIC PARTNERS SECTION */}
      <PartnersSection />

      {/* News Section */}
      <NewsSection />

      {/* Contact / CTA Section */}
      <ContactSection />

      {/* AI Assistant */}
      <ChatWidget />
    </div>
  );
}

export default App;