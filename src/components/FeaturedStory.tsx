import React from 'react';

interface FeaturedStoryProps {
  onViewStory: (slug: string) => void;
}

export const FeaturedStory: React.FC<FeaturedStoryProps> = ({ onViewStory }) => {
  return (
    <section className="relative w-full py-32 md:py-48 bg-black text-[#FFFFEE] overflow-hidden">
      {/* Background Image Showcase */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000"
          alt="Featured Wedding Story"
          className="w-full h-full object-cover brightness-75 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
        <div className="absolute inset-0 film-grain pointer-events-none" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-mega font-bold text-[#FFFFEE]/80 mb-4 inline-block px-3 py-1 bg-[#580023] text-white">
            FEATURED STORY · KERALA
          </span>

          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-white mb-6 leading-tight">
            A Day Worth Remembering.
          </h2>

          <p className="font-serif text-xl sm:text-2xl italic text-[#FFFFEE]/90 mb-10 font-light">
            Some days become memories before they even end.
          </p>

          <button
            onClick={() => onViewStory('a-wedding-in-kerala')}
            className="px-8 py-4 bg-[#FFFFEE] text-[#580023] font-bold text-xs uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-2xl hover:scale-105"
          >
            VIEW THE STORY
          </button>
        </div>
      </div>
    </section>
  );
};
