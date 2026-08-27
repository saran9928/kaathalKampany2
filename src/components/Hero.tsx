import React from 'react';

interface HeroProps {
  onExploreClick: () => void;
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onBookClick }) => {
  return (
    <section className="relative w-full h-screen min-h-[680px] flex items-center justify-center overflow-hidden bg-black text-[#FFFFEE]">
      {/* Background Image / Video Container */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000"
          alt="Cinematic Wedding Story"
          className="w-full h-full object-cover object-center scale-105 animate-pulse-slow brightness-90"
        />
        {/* Dark Vignette Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60" />
        <div className="absolute inset-0 bg-[#580023]/25 mix-blend-multiply" />
        <div className="absolute inset-0 film-grain pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center pt-16">
        <span className="inline-block text-[11px] md:text-xs uppercase tracking-mega font-bold text-[#FFFFEE]/90 mb-4 px-4 py-1.5 border border-[#FFFFEE]/30 bg-black/20 backdrop-blur-sm">
          THE KAATHAL KAMPANY
        </span>

        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight text-white leading-[1.08] max-w-4xl">
          We Capture The Moments. <br />
          <span className="italic font-normal text-[#FFFFEE]/90">You Keep The Memories.</span>
        </h1>

        <p className="mt-6 md:mt-8 text-base md:text-lg text-[#FFFFEE]/85 max-w-2xl font-light tracking-wide leading-relaxed">
          Wedding films, photography & event visuals crafted across India.
        </p>

        <div className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-4 bg-[#FFFFEE] text-[#580023] font-bold text-xs uppercase tracking-widest hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
          >
            EXPLORE OUR WORK
          </button>
          
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto px-8 py-4 bg-[#580023]/80 border border-[#FFFFEE]/40 text-[#FFFFEE] font-bold text-xs uppercase tracking-widest hover:bg-[#580023] hover:border-[#FFFFEE] transition-all duration-300"
          >
            BOOK YOUR DATE
          </button>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer group" onClick={onExploreClick}>
        <span className="text-[10px] uppercase tracking-mega font-medium text-[#FFFFEE]/70 group-hover:text-white transition-colors">
          SCROLL TO EXPLORE
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#FFFFEE] to-transparent animate-bounce" />
      </div>
    </section>
  );
};
