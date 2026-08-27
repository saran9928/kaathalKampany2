import React from 'react';
import { contactInfo } from '../data/content';
import { Compass, MapPin } from 'lucide-react';

interface CoverageProps {
  onTalkClick: () => void;
}

export const Coverage: React.FC<CoverageProps> = ({ onTalkClick }) => {
  return (
    <section className="py-24 md:py-36 bg-[#580023] text-[#FFFFEE] relative overflow-hidden">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 film-grain pointer-events-none opacity-20" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#FFFFEE]/30 bg-[#FFFFEE]/10 backdrop-blur-md text-[11px] uppercase tracking-mega font-bold text-[#FFFFEE] mb-6">
          <Compass size={14} />
          <span>DESTINATION EVENT COVERAGE</span>
        </div>

        <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-white mb-6">
          Wherever Your Story Takes You.
        </h2>

        <p className="font-serif text-xl sm:text-2xl italic text-[#FFFFEE]/90 max-w-3xl mx-auto font-light mb-12">
          From intimate celebrations to grand occasions, we're ready to travel wherever your story unfolds.
        </p>

        {/* Coverage Location Pills */}
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-16">
          {contactInfo.coverageAreas.map((area, idx) => (
            <span
              key={idx}
              className="px-5 py-2.5 bg-[#FFFFEE]/10 border border-[#FFFFEE]/20 backdrop-blur-sm text-xs md:text-sm font-medium tracking-wider text-white hover:bg-[#FFFFEE]/20 transition-colors flex items-center gap-2"
            >
              <MapPin size={12} className="text-[#FFFFEE]/70" />
              <span>{area}</span>
            </span>
          ))}
        </div>

        {/* CTA Box */}
        <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-8 bg-[#FFFFEE]/10 border border-[#FFFFEE]/20 backdrop-blur-md max-w-2xl mx-auto text-left">
          <div className="flex-1">
            <h3 className="font-serif text-2xl font-medium text-white mb-1">
              Planning A Destination Event?
            </h3>
            <p className="text-xs text-[#FFFFEE]/80 font-light">
              We provide full travel-ready photography, 360° VR and cinematic video crews.
            </p>
          </div>
          
          <button
            onClick={onTalkClick}
            className="w-full sm:w-auto px-8 py-4 bg-[#FFFFEE] text-[#580023] font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors whitespace-nowrap shadow-xl"
          >
            LET'S TALK
          </button>
        </div>
      </div>
    </section>
  );
};
