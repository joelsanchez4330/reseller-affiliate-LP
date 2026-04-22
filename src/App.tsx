import React from 'react';
import HeroSection from './pages/landing_page';

const App: React.FC = () => {
  return (
    <main className="bg-black min-h-screen w-full selection:bg-blue-500 selection:text-white">

      {/* 2. Hero Section */}
      <div id="hero">
        <HeroSection />
      </div>

      {/* 3. Placeholder for other sections */}
      {/* <div id="partners">
        <PartnerSection />
      </div> */}

      {/* 4. Footer */}
      <footer className="py-10 bg-black border-t border-white/5 text-center">
        <p className="text-gray-600 text-[10px] uppercase tracking-[0.5em]">
          © 2026 Bromen Indonesia
        </p>
      </footer>

    </main>
  );
};

export default App;