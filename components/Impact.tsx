import React from 'react';
import { BOOK_STALL_LINK } from '../constants';
import { ArrowRight } from 'lucide-react';

const Impact: React.FC = () => {
  return (
    <section id="impact" className="bg-brand-black text-white">
      {/* Comparison Header */}
      <div className="grid md:grid-cols-2">
        <div className="bg-brand-yellow text-black p-12 flex flex-col justify-center border-r border-black">
          <h3 className="font-serif text-4xl mb-8 border-b-2 border-black pb-4">Founders' Fest 2023</h3>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-3xl font-bold">₹1.2 crore</div>
              <div className="text-sm uppercase font-semibold">Turnover for stalls</div>
            </div>
            <div>
              <div className="text-3xl font-bold">150+</div>
              <div className="text-sm uppercase font-semibold">Business Participated</div>
            </div>
            <div>
              <div className="text-3xl font-bold">6 winners</div>
              <div className="text-sm uppercase font-semibold">of the business challenge</div>
            </div>
            <div>
              <div className="text-3xl font-bold">12,000+</div>
              <div className="text-sm uppercase font-semibold">Audience Footfall</div>
            </div>
          </div>
        </div>

        <div className="bg-white text-black p-12 flex flex-col justify-center">
          <h3 className="font-serif text-4xl mb-8 border-b-2 border-brand-yellow pb-4">Founders' Fest 2024</h3>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-3xl font-bold text-brand-yellow">₹2.0 crore</div>
              <div className="text-sm uppercase font-semibold">Turnover for stalls</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-yellow">180+</div>
              <div className="text-sm uppercase font-semibold">Business Participated</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-yellow">6 winners</div>
              <div className="text-sm uppercase font-semibold">of the business challenge</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-yellow">18,000+</div>
              <div className="text-sm uppercase font-semibold">Audience Footfall</div>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Images */}
      <div className="grid md:grid-cols-2 h-64 md:h-96">
        <img 
          src="https://picsum.photos/800/600?random=2" 
          alt="Fest 2023 Crowd" 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
        />
        <img 
          src="https://picsum.photos/800/600?random=3" 
          alt="Fest 2024 Crowd" 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
        />
      </div>

      {/* Traction Section */}
      <div className="py-20 px-6 max-w-7xl mx-auto">
        
        {/* Social Media Traction */}
        <div className="bg-[#0f0f0f] p-8 rounded-3xl border border-gray-800 text-center">
          <div className="mb-8">
            <span className="bg-pink-600 text-white px-4 py-1 rounded-full text-sm font-bold uppercase">Social Media Traction</span>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 mb-12">
             <div className="flex flex-col items-center">
                <div className="text-5xl font-bold mb-2">327,851</div>
                <div className="text-gray-400 mb-6">Views</div>
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="60" stroke="#333" strokeWidth="8" fill="transparent" />
                    <circle cx="64" cy="64" r="60" stroke="#db2777" strokeWidth="8" fill="transparent" strokeDasharray="377" strokeDashoffset="130" />
                  </svg>
                  <div className="absolute text-xl font-bold">65.9%</div>
                </div>
                <div className="mt-4 text-sm text-gray-400">Followers</div>
             </div>

             <div className="flex flex-col items-center">
                <div className="text-5xl font-bold mb-2">935,913</div>
                <div className="text-gray-400 mb-6">Views</div>
                 <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="60" stroke="#333" strokeWidth="8" fill="transparent" />
                    <circle cx="64" cy="64" r="60" stroke="#db2777" strokeWidth="8" fill="transparent" strokeDasharray="377" strokeDashoffset="260" />
                  </svg>
                  <div className="absolute text-xl font-bold">29.9%</div>
                </div>
                <div className="mt-4 text-sm text-gray-400">Non-followers</div>
             </div>
          </div>

          <div className="flex justify-center">
             <a 
               href={BOOK_STALL_LINK}
               target="_blank"
               rel="noopener noreferrer"
               className="bg-brand-yellow text-brand-black font-bold text-lg py-3 px-8 rounded-full hover:scale-105 hover:bg-white transition-all duration-300 flex items-center gap-2"
             >
               Book your stall now <ArrowRight size={20} />
             </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;