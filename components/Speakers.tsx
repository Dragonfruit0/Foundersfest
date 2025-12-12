import React from 'react';
import { SPEAKERS } from '../constants';

const Speakers: React.FC = () => {
  return (
    <section id="speakers" className="bg-brand-black py-24 text-white relative overflow-hidden">
      {/* Background Texture - Subtle gradients */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
         <div className="w-96 h-96 bg-brand-yellow rounded-full blur-[128px] absolute -top-20 -left-20"></div>
         <div className="w-96 h-96 bg-brand-yellow rounded-full blur-[128px] absolute bottom-0 right-0"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-serif text-5xl md:text-7xl mb-2 text-white">Previous</h2>
          <h2 className="font-serif text-5xl md:text-7xl text-brand-yellow italic">Speakers</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SPEAKERS.map((speaker, idx) => (
            <div 
              key={idx} 
              className="group relative p-8 bg-[#111] border border-gray-800 hover:border-brand-yellow transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
               {/* Hover Glow */}
               <div className="absolute inset-0 bg-brand-yellow opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>

               <div className="relative z-10">
                 <div className="flex items-start justify-between mb-4">
                    <span className="font-mono text-xs text-gray-600 group-hover:text-brand-yellow transition-colors">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="w-2 h-2 rounded-full bg-gray-800 group-hover:bg-brand-yellow transition-colors"></div>
                 </div>

                 <img src={speaker.image} alt={speaker.name} className="w-full h-48 object-cover object-top mb-4" />

                 <h3 className="font-serif text-2xl text-gray-100 group-hover:text-brand-yellow transition-colors duration-300 leading-tight mb-6 min-h-[4rem] flex items-center">
                   {speaker.name}
                 </h3>
                 
                 <div className="border-t border-gray-800 group-hover:border-gray-600 pt-4 transition-colors">
                   <p className="font-sans text-xs text-gray-400 group-hover:text-white transition-colors duration-300 uppercase tracking-wider leading-relaxed">
                     {speaker.title}
                   </p>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speakers;