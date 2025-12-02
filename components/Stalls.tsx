import React from 'react';
import { STALL_PRICING, BOOK_STALL_LINK } from '../constants';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const Stalls: React.FC = () => {
  return (
    <section id="stalls" className="py-20 bg-brand-black text-white">
      {/* Introduction */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <h2 className="font-serif text-brand-yellow text-5xl md:text-7xl mb-8">Stalls</h2>
            <div className="space-y-6 text-xl text-gray-300">
              <p>
                Perfect for brands looking for users, feedback, visibility and sales.
              </p>
              <p>
                Founders’ Fest stalls put you directly in front of a community that loves to support builders.
              </p>
              <p>
                Our stalls bring together Hyderabad’s diverse maker community, food, crafts, D2C, lifestyle, tech, founders and student businesses.
              </p>
            </div>
            <div className="mt-8 text-brand-yellow font-bold text-lg">
              www.foundersfest.org
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="rounded-lg overflow-hidden border-4 border-white">
              <img 
                src="https://picsum.photos/800/600?random=1" 
                alt="Event Stalls" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-end mb-16">
          {STALL_PRICING.map((stall, idx) => (
            <div 
              key={idx} 
              className={`relative rounded-3xl p-6 h-full flex flex-col ${stall.bg} ${stall.text} ${stall.highlight ? 'transform scale-105 shadow-2xl z-10 border-4 border-white' : ''}`}
              style={{ minHeight: '500px' }}
            >
              {stall.tag && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-md">
                  {stall.tag}
                </div>
              )}
              
              <div className="mb-4">
                <h3 className="text-3xl font-bold mb-2 font-serif">{stall.type}</h3>
                <p className="text-sm opacity-90 min-h-[40px]">{stall.description}</p>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                {stall.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 size={16} className="mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto border-t border-current pt-4 text-center">
                <span className="text-3xl font-bold">{stall.price}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a 
            href={BOOK_STALL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-yellow text-brand-black font-bold text-lg md:text-xl py-4 px-12 rounded-full hover:scale-105 hover:bg-white transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(255,215,0,0.3)]"
          >
            Book your stall now <ArrowRight size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Stalls;