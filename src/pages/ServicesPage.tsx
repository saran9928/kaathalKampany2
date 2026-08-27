import React from 'react';
import { Services } from '../components/Services';
import { Process } from '../components/Process';
import { FinalCTA } from '../components/FinalCTA';
import { SEO } from '../components/SEO';

interface ServicesPageProps {
  onNavigatePage: (page: string) => void;
  onOpenVRModal: () => void;
  onOpenVideoModal: (url: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigatePage,
  onOpenVRModal,
  onOpenVideoModal
}) => {
  return (
    <div className="pt-24 min-h-screen bg-[#FFFFEE]">
      <SEO title="Services | The Kaathal Kampany" description="Photography, Cinematic Videography, 360° VR Video, and Drone Cinematography for weddings and events across India." />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 text-center">
        <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 mb-3 block">
          OUR CAPABILITIES
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-[#580023]">
          Event Visual Storytelling.
        </h1>
        <p className="mt-4 text-base md:text-lg text-[#580023]/80 font-serif italic max-w-2xl mx-auto">
          Tailored photography, film, spatial 360° VR, and drone cinematography packages.
        </p>
      </div>

      <Services
        onSelectService={() => onNavigatePage('contact')}
        onOpenVRModal={onOpenVRModal}
        onOpenVideoModal={onOpenVideoModal}
      />

      <Process />

      <FinalCTA
        onStartConversation={() => onNavigatePage('contact')}
        onViewWork={() => onNavigatePage('work')}
      />
    </div>
  );
};
