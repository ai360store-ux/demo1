
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Requirements from './components/Requirements';
import AboutMentor from './components/AboutMentor';
import Steps from './components/Steps';
import SuccessStories from './components/SuccessStories';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Requirements />
        <AboutMentor />
        <Steps />
        <SuccessStories />
        <FAQ />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default App;
