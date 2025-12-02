import React from 'react';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { BOOK_STALL_LINK } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-brand-black flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Background Text Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex flex-wrap content-start justify-center overflow-hidden select-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} className="font-serif text-6xl text-brand-yellow m-8 whitespace-nowrap transform -rotate-12">
            Founders' Fest '25
          </span>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 flex flex-col items-center">
        <h2 className="font-serif text-brand-yellow text-4xl md:text-6xl mb-4 italic tracking-wider">
          Founders' Fest '25
        </h2>
        
        <h1 className="font-serif text-white text-7xl md:text-9xl font-bold mb-12 tracking-tight">
          <span className="text-brand-yellow">Stall</span> Deck
        </h1>

        <div className="w-full bg-brand-yellow text-brand-black py-4 px-2 mb-12 transform -skew-x-6">
          <div className="transform skew-x-6 flex flex-wrap justify-center gap-4 md:gap-12 text-lg md:text-2xl font-bold uppercase tracking-wide">
            <span>30,000+ Footfall</span>
            <span className="hidden md:inline">|</span>
            <span>200+ Startups+SMBs</span>
            <span className="hidden md:inline">|</span>
            <span>2000+ Founders</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-16 text-xl md:text-2xl text-white font-semibold mb-12">
          <div className="flex items-center gap-3">
            <Calendar className="text-brand-yellow w-8 h-8" />
            <span>31st Dec ‘25 - 1st Jan ‘26</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="text-brand-yellow w-8 h-8" />
            <span>Public Gardens, Nampally</span>
          </div>
        </div>

        <a 
          href={BOOK_STALL_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brand-yellow text-brand-black font-bold text-lg md:text-xl py-4 px-8 rounded-full hover:scale-105 hover:bg-white transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(255,215,0,0.3)]"
        >
          Book your stall now <ArrowRight size={24} />
        </a>
      </div>
    </div>
  );
};

export default Hero;