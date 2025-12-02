import React from 'react';

const SPONSORS = [
  "meanbuy", "Caspian Healthcare", "SHAHEEN", "Moghal Constructions", "The Siasat Daily",
  "Beyond Borders", "MAVROX", "Infinite loop", "FYI.IS", "CS.CODE.IN",
  "MS EDUCATION ACADEMY", "INTELLIXAA", "SAHAYATA TRUST", "ExPlus",
  "S-Hub", "Code For India", "LANDMARK CONSTRUCTIONS", "Madina Schools",
  "goodmind.app", "nirmaan.org", "TGIC", "Hyderabad Hustlers", "Pista House",
  "Student Tribe", "I am", "draftroom.in", "HYSEA", "bio reform",
  "naandi ventures", "Growth Hub", "student union.im", "Origin", "MyStartup",
  "CoKarma", "EvolveX", "t-hub", "T WORKS", "We Hub", "AgHub", "TiE",
  "Bala vikasa", "COWE", "Telangana Chapter", "IIIT Hyderabad"
];

const Sponsors: React.FC = () => {
  return (
    <section className="bg-white py-20">
       <div className="max-w-7xl mx-auto px-6 text-center">
         <div className="mb-12">
            <h2 className="font-serif text-5xl md:text-6xl text-black mb-2">Previous</h2>
            <h2 className="font-serif text-5xl md:text-6xl text-brand-yellow drop-shadow-md">
              Sponsors & Partners
            </h2>
            <h3 className="font-serif text-3xl md:text-4xl text-black mt-2">@Founders' Fest</h3>
         </div>
         
         <div className="flex flex-wrap justify-center gap-4 md:gap-6 grayscale hover:grayscale-0 transition-all duration-500">
           {SPONSORS.map((sponsor, idx) => (
             <span key={idx} className="inline-block px-4 py-2 border-2 border-gray-200 rounded-full text-lg md:text-xl font-bold text-gray-400 uppercase tracking-wide hover:border-brand-black hover:text-brand-black transition-colors cursor-default select-none">
               {sponsor}
             </span>
           ))}
         </div>
       </div>
    </section>
  );
};

export default Sponsors;