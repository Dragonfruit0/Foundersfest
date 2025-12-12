import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { SECTORS_DATA, BOOK_STALL_LINK } from '../constants';
import { ArrowRight } from 'lucide-react';

const Organizer: React.FC = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* About EdVenture Park */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-12">
          <div className="md:w-1/3 text-center md:text-left">
            <h3 className="text-brand-yellow font-serif text-2xl italic mb-4">Brought to you by,</h3>
            {/* Logo Placeholder */}
            <div className="text-4xl font-serif mb-2">Startups @ EdVenture Park</div>
            <div className="w-16 h-1 bg-brand-yellow mb-6 mx-auto md:mx-0"></div>
          </div>
          <div className="md:w-2/3 text-lg md:text-xl text-center md:text-left leading-relaxed">
            <p className="mb-4">
              <span className="text-brand-yellow font-bold text-2xl">5 Years | 300 Startups</span>
            </p>
            <p>
              EdVenture Incubation Foundation is <span className="font-bold underline decoration-brand-yellow">India's first and largest</span> student focused non-academic startup incubator for ideation and early stage startups.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 text-center">
          <div className="p-4">
            <div className="text-4xl md:text-5xl font-bold mb-2">600+</div>
            <div className="text-gray-400">Student Entrepreneurs</div>
          </div>
          <div className="p-4">
            <div className="text-4xl md:text-5xl font-bold mb-2">70+</div>
            <div className="text-gray-400">Partner Colleges</div>
          </div>
          <div className="p-4">
            <div className="text-4xl md:text-5xl font-bold mb-2">&lt;60%</div>
            <div className="text-gray-400">Women</div>
          </div>
          <div className="p-4">
            <div className="text-4xl md:text-5xl font-bold mb-2">10,000+</div>
            <div className="text-gray-400">Community of Students</div>
          </div>
          <div className="p-4 col-span-2 md:col-span-2">
            <div className="text-4xl md:text-5xl font-bold mb-2">11 Million</div>
            <div className="text-gray-400">Funded in Startups</div>
          </div>
          <div className="p-4 col-span-2 md:col-span-2">
            <div className="text-4xl md:text-5xl font-bold mb-2">5+</div>
            <div className="text-gray-400">Government Partners</div>
          </div>
        </div>

        {/* Startups @ EdVenture Park */}
        <div className="bg-white text-black rounded-3xl p-8 md:p-12 mb-12">
          <h2 className="font-serif text-4xl md:text-6xl text-center mb-12">Startups @ EdVenture Park</h2>
          
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Stages Pipeline */}
            <div className="lg:w-1/2">
              <div className="bg-brand-yellow text-black font-bold px-6 py-2 inline-block mb-8 text-xl transform -skew-x-12">Stages</div>
              <div className="relative border-l-4 border-gray-200 ml-4 space-y-12 pb-12">
                {[
                  { stage: "Ideation", count: "273 Startups" },
                  { stage: "MVP/Prototyping", count: "110 Startups" },
                  { stage: "Market launch", count: "50 Startups" },
                  { stage: "Revenue (50L - 5Cr)", count: "4 Startups" },
                  { stage: "Revenue (10L - 50L)", count: "10 Startups" },
                  { stage: "Revenue (<10L)", count: "36 Startups" }
                ].map((item, idx) => (
                  <div key={idx} className="relative pl-8">
                    <div className="absolute -left-[10px] top-1 w-5 h-5 bg-brand-yellow rounded-full border-2 border-white"></div>
                    <div className="font-bold text-xl">{item.stage}</div>
                    <div className="text-gray-600">{item.count}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sectors Chart */}
            <div className="lg:w-1/2 flex flex-col items-center">
               <div className="bg-brand-yellow text-black font-bold px-6 py-2 inline-block mb-8 text-xl transform -skew-x-12">Sectors</div>
               <div className="w-full h-[400px]">
                 <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                     <Pie
                       data={SECTORS_DATA}
                       cx="50%"
                       cy="50%"
                       innerRadius={80}
                       outerRadius={140}
                       fill="#8884d8"
                       paddingAngle={2}
                       dataKey="value"
                       label={({ name, value }) => `${name} ${value}`}
                     >
                       {SECTORS_DATA.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.fill} />
                       ))}
                     </Pie>
                     <Tooltip />
                   </PieChart>
                 </ResponsiveContainer>
               </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <a 
            href={BOOK_STALL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-yellow text-brand-black font-bold text-lg md:text-xl py-4 px-8 rounded-full hover:scale-105 hover:bg-white transition-all duration-300 flex items-center gap-2 shadow-lg"
          >
            Book your stall now <ArrowRight size={24} />
          </a>
        </div>

        <div className="text-center mt-12">
          <p className="text-lg">Brought to you by + Startups @ EdVenture Park</p>
        </div>
      </div>
    </section>
  );
};

export default Organizer;