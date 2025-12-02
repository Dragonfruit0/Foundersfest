import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Stalls from './components/Stalls';
import Organizer from './components/Organizer';
import Impact from './components/Impact';
import Zones from './components/Zones';
import Demographics from './components/Demographics';
import Speakers from './components/Speakers';
import Sponsors from './components/Sponsors';
import Footer from './components/Footer';

function App() {
  return (
    <div className="antialiased min-h-screen">
      <Hero />
      <About />
      <Organizer />
      <Impact />
      <Sponsors />
      <Zones />
      <Demographics />
      <Stalls />
      <Speakers />
      <Footer />
      
      {/* Sticky Call to Action for Mobile */}
      <div className="fixed bottom-4 right-4 z-50 md:hidden">
        <a 
          href="#stalls" 
          className="bg-brand-yellow text-black font-bold py-3 px-6 rounded-full shadow-lg border-2 border-white flex items-center gap-2"
        >
          Book a Stall
        </a>
      </div>
    </div>
  );
}

export default App;