import React from 'react';
import { ZONES, ATTENDEE_DATA, SNEAK_PEEK, BOOK_STALL_LINK } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ArrowRight } from 'lucide-react';

const Zones: React.FC = () => {
  return (
    <section id="zones" className="bg-brand-black text-white py-20">
      
      {/* Zones List */}
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
             <img src="https://picsum.photos/400/300?random=20" className="rounded-2xl object-cover w-full h-48" alt="Zone 1" />
             <img src="https://picsum.photos/400/300?random=21" className="rounded-2xl object-cover w-full h-48" alt="Zone 2" />
             <img src="https://picsum.photos/400/300?random=22" className="rounded-2xl object-cover w-full h-48" alt="Zone 3" />
             <img src="https://picsum.photos/400/300?random=23" className="rounded-2xl object-cover w-full h-48" alt="Zone 4" />
          </div>
          <div className="lg:w-1/2">
            <h2 className="font-serif text-brand-yellow text-5xl mb-12">ZONES @Founders’ Fest</h2>
            <div className="space-y-6">
              {ZONES.map((zone, idx) => (
                <div key={idx} className="flex items-center gap-4 text-2xl font-bold">
                  <span className="text-brand-yellow text-3xl">➔</span>
                  <span>{zone.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Who is Attending Chart */}
      <div className="bg-white text-black py-20 mb-32">
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex flex-col lg:flex-row items-center">
             <div className="lg:w-1/2 mb-12 lg:mb-0">
               <h2 className="font-serif text-6xl md:text-8xl mb-4">WHO IS <br/><span className="italic">ATTENDING</span></h2>
               <div className="font-serif text-brand-yellow text-6xl md:text-8xl transform -rotate-6 origin-bottom-left">Founders' Fest '25</div>
             </div>
             <div className="lg:w-1/2 h-[500px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={ATTENDEE_DATA}
                     cx="50%"
                     cy="50%"
                     outerRadius={180}
                     label={({name, value}) => `${name} ${value}%`}
                     dataKey="value"
                   >
                     {ATTENDEE_DATA.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={entry.fill} stroke="white" strokeWidth={2} />
                     ))}
                   </Pie>
                   <Tooltip />
                 </PieChart>
               </ResponsiveContainer>
               <p className="text-center font-bold mt-4">An academic turnout like never before - 100+ colleges, thousands of students, one shared ecosystem</p>
             </div>
           </div>
        </div>
      </div>

      {/* Sneak Peek Features */}
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-serif text-center text-5xl mb-2 text-white">sneak peek into</h2>
        <h2 className="font-serif text-center text-6xl text-white mb-20">FOUNDERS’ FEST ‘25</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
          {SNEAK_PEEK.map((item, idx) => (
            <div key={idx} className="bg-[#111] p-8 rounded-2xl border border-gray-800 hover:border-brand-yellow transition-colors duration-300">
              <div className="w-16 h-16 bg-brand-yellow rounded-full flex items-center justify-center mb-6 text-black">
                <item.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
           <a 
             href={BOOK_STALL_LINK}
             target="_blank"
             rel="noopener noreferrer"
             className="bg-brand-yellow text-brand-black font-bold text-lg md:text-xl py-4 px-10 rounded-full hover:scale-105 hover:bg-white transition-all duration-300 flex items-center gap-2 shadow-lg"
           >
             Book your stall now <ArrowRight size={24} />
           </a>
        </div>
      </div>

    </section>
  );
};

export default Zones;