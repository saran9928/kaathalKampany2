import React from 'react';
import { PortfolioGrid } from '../components/PortfolioGrid';
import { SEO } from '../components/SEO';

interface WorkPageProps {
  onSelectProject: (slug: string) => void;
  onOpenLightbox: (imageUrl: string, caption: string) => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onSelectProject, onOpenLightbox }) => {
  return (
    <div className="pt-24 min-h-screen bg-[#FFFFEE]">
      <SEO title="Our Work | The Kaathal Kampany" description="Explore our portfolio of wedding films, event photography, VR experiences and drone visuals across India." />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 text-center">
        <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 mb-3 block">
          PORTFOLIO ARCHIVE
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-[#580023]">
          Stories Crafted Across India.
        </h1>
        <p className="mt-4 text-base md:text-lg text-[#580023]/80 font-serif italic max-w-2xl mx-auto">
          "We don't just capture what happened. We capture how it felt."
        </p>
      </div>

      <PortfolioGrid
        onSelectProject={onSelectProject}
        onOpenLightbox={onOpenLightbox}
      />
    </div>
  );
};
