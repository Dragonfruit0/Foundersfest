import React from 'react';
import { SNEAK_PEEK } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white text-brand-black relative">
      <div className="text-center mb-12">
        <h2 className="font-black-mango text-6xl text-brand-yellow mb-8">Founders' Fest</h2>
        <div className="overflow-hidden bg-black text-brand-yellow py-3">
          <div className="whitespace-nowrap animate-marquee inline-block font-bold uppercase tracking-wider text-lg">
            Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship •Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship •Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship •Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship •Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship •Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship • Hyderabad’s Largest Celebration of Entrepreneurship •&nbsp;
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-lg md:text-xl leading-relaxed text-center mb-16 text-gray-800 space-y-6">
          <p>
            <span className="font-black-mango">Founders' Fest</span> is where <span className="font-bold">Hyderabad’s</span> entrepreneurial energy becomes visible.
          </p>
          <p>
            In a city full of ideas and emerging talent, <span className="font-black-mango">Founders' Fest</span> has grown into a definitive platform for founders, creators, small businesses and early teams who are shaping what comes next. This is where products are showcased, conversations begin and connections form between people who are actively building.
          </p>
          <p>
            It celebrates the qualities that define Hyderabad’s builders, resilience, creativity and the willingness to take ideas from concept to reality. <span className="font-black-mango">Founders' Fest</span> brings together products, projects, stories and people, creating an environment where innovation feels accessible and community-driven.
          </p>
          <p>
            For participants at any stage, early, growing, or scaling, <span className="font-black-mango">Founders' Fest</span> offers a credible space to be seen, to learn and to belong. It’s where innovation meets community, and where the next wave of builders gets a platform to shine.
          </p>
        </div>

        <div className="text-center mb-16">
          <h3 className="font-serif text-5xl text-brand-black mb-12">What to Expect</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SNEAK_PEEK.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-6 bg-gray-100 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-brand-yellow rounded-full flex items-center justify-center mb-4 text-black">
                  <item.icon size={32} />
                </div>
                <h4 className="font-bold text-xl mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default About;
