import React, { useState } from 'react';
import { portfolioItems } from '../data/content';
import { CategoryType, PortfolioItem } from '../types';
import { Eye, Compass, Plane } from 'lucide-react';

interface PortfolioGridProps {
  onSelectProject: (slug: string) => void;
  onOpenLightbox?: (imageUrl: string, caption: string) => void;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');

  const categories: CategoryType[] = ['All', 'Weddings', 'Corporate', 'Celebrations', 'Pre-Weddings', 'Events'];

  const filteredItems = selectedCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <section className="py-24 md:py-36 bg-[#FFFFEE] text-[#580023]" id="portfolio-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 mb-3">
            OUR WORK
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight">
            Stories We've Been Part Of.
          </h2>
          <p className="mt-4 text-base text-[#580023]/75 font-light max-w-xl">
            A curated glimpse into celebrations across India, documented with visual depth and genuine emotion.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-16 border-b border-[#580023]/15 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-[#580023] text-[#FFFFEE] shadow-md'
                  : 'bg-transparent text-[#580023]/70 hover:text-[#580023] hover:bg-[#580023]/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {filteredItems.map((item: PortfolioItem) => (
            <div
              key={item.id}
              className="group relative cursor-pointer editorial-card overflow-hidden bg-black text-[#FFFFEE]"
              onClick={() => onSelectProject(item.slug)}
            >
              {/* Image Container with Dynamic Height */}
              <div
                className={`relative overflow-hidden ${
                  item.aspectRatio === 'portrait'
                    ? 'h-[480px]'
                    : item.aspectRatio === 'tall'
                    ? 'h-[540px]'
                    : item.aspectRatio === 'square'
                    ? 'h-[360px]'
                    : 'h-[320px]'
                }`}
              >
                <img
                  src={item.coverImage}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Subtle Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-[10px] uppercase tracking-widest font-semibold text-[#FFFFEE] border border-white/20">
                    {item.category}
                  </span>

                  <div className="flex items-center gap-2">
                    {item.hasVR && (
                      <span className="p-1.5 bg-[#580023]/90 text-white rounded-full text-[10px]" title="360° VR Experience Included">
                        <Compass size={14} />
                      </span>
                    )}
                    {item.hasDrone && (
                      <span className="p-1.5 bg-[#580023]/90 text-white rounded-full text-[10px]" title="Drone Cinematography Included">
                        <Plane size={14} />
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10 transform transition-transform duration-500 group-hover:translate-y-0">
                  <span className="text-[11px] uppercase tracking-widest text-[#FFFFEE]/70 font-medium block mb-1">
                    {item.location} · {item.date}
                  </span>

                  <h3 className="font-serif text-2xl font-medium text-white mb-2 group-hover:text-[#FFFFEE] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#FFFFEE]/80 font-light line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.shortDescription}
                  </p>

                  <div className="flex items-center justify-between border-t border-white/20 pt-3 text-[11px] font-bold uppercase tracking-widest text-[#FFFFEE]">
                    <span>VIEW STORY</span>
                    <span className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Eye size={14} />
                      <span>EXPLORE</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-[#580023]/60">
            <p className="font-serif text-2xl">No stories currently found for this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};
