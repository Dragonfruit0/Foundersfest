import React from 'react';

const Demographics: React.FC = () => {
  return (
    <section id="demographics" className="bg-black py-20 text-white relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 bg-brand-yellow w-2 md:w-4"></div>
      <div className="max-w-7xl mx-auto px-6 pl-12">
        <h2 className="font-black-mango text-5xl md:text-7xl mb-20">Audience <span className="text-gray-400">@Founders’ Fest</span></h2>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Concentric Circles Visualization */}
          <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] flex-shrink-0">
            <div className="absolute inset-0 rounded-full bg-brand-yellow opacity-100 flex items-center justify-start pl-8 text-black font-bold z-10"></div>
            <div className="absolute inset-[10%] rounded-full bg-[#fceba7] opacity-100 flex items-center justify-start pl-8 text-black font-bold z-20"></div>
            <div className="absolute inset-[20%] rounded-full bg-[#fffce8] opacity-100 flex items-center justify-start pl-8 text-black font-bold z-30"></div>
            <div className="absolute inset-[30%] rounded-full bg-white opacity-100 flex items-center justify-center text-black font-bold z-40 shadow-inner">
               <span className="text-4xl">10%</span>
            </div>
            
            {/* Labels pointing to rings - Simulated with absolute positioning text for simplicity in React without complex SVG */}
            <div className="absolute top-[10%] left-1/2 text-black font-bold z-50 transform -translate-x-1/2">40%</div>
            <div className="absolute top-[22%] left-1/2 text-black font-bold z-50 transform -translate-x-1/2">30%</div>
            <div className="absolute top-[35%] left-1/2 text-black font-bold z-50 transform -translate-x-1/2">20%</div>
          </div>

          {/* Legend/Details */}
          <div className="space-y-12">
            <div className="border-l-4 border-brand-yellow pl-6">
              <h3 className="text-2xl text-brand-yellow font-bold mb-2">Founders & Innovators (40%)</h3>
              <p className="text-gray-300">The early-stage founders, builders and innovators who are actively turning ideas into products. They come to showcase, learn, network and connect with people building at the same pace.</p>
            </div>
            
            <div className="border-l-4 border-[#fceba7] pl-6">
              <h3 className="text-2xl text-[#fceba7] font-bold mb-2">Enterprise Clients (30%)</h3>
              <p className="text-gray-300">Large organisations exploring partnerships, vendor opportunities and innovative solutions from emerging startups and SMBs.</p>
            </div>

            <div className="border-l-4 border-[#fffce8] pl-6">
              <h3 className="text-2xl text-[#fffce8] font-bold mb-2">Families & Consumers (20%)</h3>
              <p className="text-gray-300">Visitors enjoying the fest atmosphere while discovering innovative products and services created by local founders.</p>
            </div>

            <div className="border-l-4 border-white pl-6">
              <h3 className="text-2xl text-white font-bold mb-2">Media & Influencers (10%)</h3>
              <p className="text-gray-300">Press, publications and influencers engaging with founders and showcasing Founders’ Fest’s key moments and innovations.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Demographics;