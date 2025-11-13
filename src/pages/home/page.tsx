import { useState } from 'react';
import Header from './components/Header';
import UrgencyBar from './components/UrgencyBar';
import HeroSection from './components/HeroSection';
import TargetGate from './components/TargetGate';
import ProblemSection from './components/ProblemSection';
import ProgramOverview from './components/ProgramOverview';
import OutcomeSection from './components/OutcomeSection';
import FAQSection from './components/FAQSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <UrgencyBar />
      <Header />
      <main>
        <HeroSection />
        <TargetGate />
        <ProblemSection />
        <ProgramOverview />
        <OutcomeSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
