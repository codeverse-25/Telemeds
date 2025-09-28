import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import MissionSection from './components/MissionSection';
import TeamSection from './components/TeamSection';
import TechnologySection from './components/TechnologySection';
import ImpactSection from './components/ImpactSection';
import VisionSection from './components/VisionSection';

const AboutTeleMeds = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>About TeleMeds - Healthcare as a Right, Not a Privilege</title>
        <meta name="description" content="Learn about TeleMeds' mission to bring quality healthcare to rural Punjab through AI-powered assistance and human doctor oversight. Discover our team, technology, and impact." />
        <meta name="keywords" content="TeleMeds, rural healthcare, telemedicine, AI health assistant, Punjab healthcare, medical consultation, prescription verification" />
        <meta property="og:title" content="About TeleMeds - Healthcare as a Right, Not a Privilege" />
        <meta property="og:description" content="Bridging traditional health wisdom with modern medical technology for rural Punjab communities." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/about-tele-meds" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <HeroSection />
          <MissionSection />
          <TeamSection />
          <TechnologySection />
          <ImpactSection />
          <VisionSection />
        </main>

        {/* Footer */}
        <footer className="bg-text-primary text-white py-12">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="text-center space-y-4">
              <div className="text-lg font-semibold">TeleMeds</div>
              <div className="text-sm opacity-80">
                Healthcare as a Right, Not a Privilege
              </div>
              <div className="text-xs opacity-60">
                © {new Date()?.getFullYear()} TeleMeds. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default AboutTeleMeds;