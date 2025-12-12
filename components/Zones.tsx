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
             <img src="./components/images/zones/zone1.png" className="rounded-2xl object-cover w-full h-48" alt="Zone 1" />
             <img src="./components/images/zones/zone2.png" className="rounded-2xl object-cover w-full h-48" alt="Zone 2" />
             <img src="./components/images/zones/zone3.png" className="rounded-2xl object-cover w-full h-48" alt="Zone 3" />
             <img src="./components/images/zones/zone4.png" className="rounded-2xl object-cover w-full h-48" alt="Zone 4" />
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

    </section>
  );
};

export default Zones;