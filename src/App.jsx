import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Marquee from './components/Marquee';
import MethodSection from './components/MethodSection';
import StatsBand from './components/StatsBand';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <Marquee />
      <MethodSection />
      <StatsBand />
      <CTASection />
      <Footer />
    </>
  );
}

export default App;
