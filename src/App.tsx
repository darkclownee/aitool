import React from 'react';
import TopNavBar from './components/TopNavBar';
import SideNavBar from './components/SideNavBar';
import HeroSection from './components/HeroSection';
import BentoGrid from './components/BentoGrid';
import Footer from './components/Footer';
import FAB from './components/FAB';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <TopNavBar />
      <div className="flex flex-1">
        <SideNavBar />
        <main className="flex-1 lg:ml-72 bg-surface">
          <HeroSection />
          <BentoGrid />
        </main>
      </div>
      <Footer />
      <FAB />
    </div>
  );
};

export default App;
