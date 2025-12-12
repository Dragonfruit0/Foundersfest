
import React from 'react';
import { Globe, Mail, Phone, Wallet } from 'lucide-react';
import footerLogo from './images/fflogo.png';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="relative bg-black text-white py-20 overflow-hidden">
      {/* Curved Background Shape - Simulated with clip-path or simple absolute div */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#111] transform skew-x-12 translate-x-1/4 z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        
        {/* Logo Area */}
        <div className="mb-12 md:mb-0">
          <img src={footerLogo} alt="Founders' Fest Logo" className="w-80 md:w-96" />
        </div>

        {/* Contact Info */}
        <div className="space-y-6 text-lg md:text-xl">
          <h3 className="text-2xl italic mb-6">Get in touch for more details:</h3>
          
          <div className="flex items-center gap-4 hover:text-brand-yellow transition-colors">
            <Globe className="text-brand-yellow" />
            <a href="https://www.foundersfest.org" target="_blank" rel="noopener noreferrer">www.foundersfest.org</a>
          </div>

          <div className="flex items-center gap-4 hover:text-brand-yellow transition-colors">
            <Mail className="text-brand-yellow" />
            <a href="mailto:team@foundersfest.org">team@foundersfest.org</a>
          </div>

          <div className="flex items-center gap-4">
            <Phone className="text-brand-yellow" />
            <span>+91 630 980 6633 | 93539 94283</span>
          </div>

          <div className="flex items-center gap-4">
            <Wallet className="text-brand-yellow" />
            <span>UPI: edventurepark@icici</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 text-center mt-20 text-gray-600 text-sm">
        © 2025 <span className="font-black-mango">Founders' Fest</span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;