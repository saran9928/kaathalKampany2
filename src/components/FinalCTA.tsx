import React from 'react';

interface FinalCTAProps {
  onStartConversation: () => void;
  onViewWork: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartConversation, onViewWork }) => {
  return (
    <section className="py-28 md:py-44 bg-[#580023] text-[#FFFFEE] relative overflow-hidden text-center">
      {/* Subtle Grain Overlay */}
      <div className="absolute inset-0 film-grain opacity-25 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10">
        <span className="text-xs uppercase tracking-mega font-bold text-[#FFFFEE]/70 mb-4 inline-block">
          THE KAATHAL KAMPANY
        </span>

        <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-white mb-6 leading-tight">
          Your Story Deserves To Be Remembered.
        </h2>

        <p className="font-serif text-xl sm:text-2xl italic text-[#FFFFEE]/90 font-light max-w-2xl mx-auto mb-12">
          Planning a wedding, celebration or corporate event? Let's capture it.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 max-w-md mx-auto">
          <button
            onClick={onStartConversation}
            className="w-full sm:w-auto px-8 py-4 bg-[#FFFFEE] text-[#580023] font-bold text-xs uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-2xl hover:scale-105"
          >
            START A CONVERSATION
          </button>

          <button
            onClick={onViewWork}
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-[#FFFFEE]/40 text-[#FFFFEE] font-bold text-xs uppercase tracking-widest hover:bg-[#FFFFEE]/10 hover:border-[#FFFFEE] transition-all duration-300"
          >
            VIEW OUR WORK
          </button>
        </div>
      </div>
    </section>
  );
};
