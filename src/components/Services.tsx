import React, { useState } from 'react';
import { servicesData, additionalServicesData } from '../data/content';
import { Camera, Film, Compass, Plane, ChevronDown, ChevronUp } from 'lucide-react';

interface ServicesProps {
  onSelectService?: (serviceId: string) => void;
  onOpenVRModal?: () => void;
  onOpenVideoModal?: (videoUrl: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService, onOpenVRModal, onOpenVideoModal }) => {
  const [showAllServices, setShowAllServices] = useState(false);

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'photography':
        return <Camera className="w-6 h-6 text-[#580023]" />;
      case 'videography':
        return <Film className="w-6 h-6 text-[#580023]" />;
      case 'vr-360':
        return <Compass className="w-6 h-6 text-[#580023]" />;
      case 'drone':
        return <Plane className="w-6 h-6 text-[#580023]" />;
      default:
        return <Camera className="w-6 h-6 text-[#580023]" />;
    }
  };

  return (
    <section className="py-24 md:py-36 bg-[#580023] text-[#FFFFEE] relative overflow-hidden" id="services-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-xs uppercase tracking-mega font-bold text-[#FFFFEE]/70 mb-3">
            WHAT WE DO
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight text-white">
            We Capture It All.
          </h2>
          <div className="w-16 h-[1px] bg-[#FFFFEE]/30 mt-6" />
        </div>

        {/* Primary Services Stack */}
        <div className="space-y-16 lg:space-y-24">
          {servicesData.filter(s => s.isActive).map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Text Content Column */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-serif text-4xl lg:text-5xl font-light text-[#FFFFEE]/40">
                      {service.number}
                    </span>
                    <div className="p-2.5 rounded-full bg-[#FFFFEE]/10 border border-[#FFFFEE]/20">
                      {getServiceIcon(service.id)}
                    </div>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-3">
                    {service.title}
                  </h3>

                  <p className="font-serif text-lg md:text-xl italic text-[#FFFFEE]/90 mb-6">
                    "{service.subheading}"
                  </p>

                  <p className="text-sm md:text-base font-light text-[#FFFFEE]/80 leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Key Capabilities List */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs uppercase tracking-wider text-[#FFFFEE]/90 mb-8 border-t border-b border-[#FFFFEE]/15 py-6">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFEE]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interactive Action Trigger */}
                  <div className="flex flex-wrap gap-4">
                    {service.id === 'vr-360' && onOpenVRModal && (
                      <button
                        onClick={onOpenVRModal}
                        className="px-6 py-3 bg-[#FFFFEE] text-[#580023] font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors"
                      >
                        DEMO 360° EXPERIENCE
                      </button>
                    )}

                    {service.id === 'videography' && onOpenVideoModal && (
                      <button
                        onClick={() => onOpenVideoModal('https://www.w3schools.com/html/mov_bbb.mp4')}
                        className="px-6 py-3 bg-[#FFFFEE] text-[#580023] font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors"
                      >
                        WATCH SAMPLE FILM
                      </button>
                    )}

                    {onSelectService && (
                      <button
                        onClick={() => onSelectService(service.id)}
                        className="px-6 py-3 border border-[#FFFFEE]/40 text-[#FFFFEE] font-bold text-xs uppercase tracking-widest hover:bg-[#FFFFEE]/10 transition-colors"
                      >
                        ENQUIRE ABOUT {service.title.toUpperCase()}
                      </button>
                    )}
                  </div>
                </div>

                {/* Visual Image Column */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="relative group img-zoom-container border border-[#FFFFEE]/20 shadow-2xl overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[380px] sm:h-[480px] object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Capabilities Section */}
        <div className="mt-28 border-t border-[#FFFFEE]/20 pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs uppercase tracking-mega font-bold text-[#FFFFEE]/70 block mb-2">
                COMPLETE EVENT VISUAL SUITE
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl font-medium text-white">
                Additional Visual Services
              </h3>
            </div>
            <button
              onClick={() => setShowAllServices(!showAllServices)}
              className="mt-4 md:mt-0 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFFFEE] hover:underline"
            >
              <span>{showAllServices ? 'Show Primary Only' : 'View Full Service Suite'}</span>
              {showAllServices ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServicesData
              .filter(s => showAllServices || s.isActive)
              .slice(0, showAllServices ? 15 : 6)
              .map((item, index) => (
                <div
                  key={index}
                  className="p-6 bg-[#FFFFEE]/5 border border-[#FFFFEE]/10 hover:border-[#FFFFEE]/30 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#FFFFEE]/60 block mb-2 font-semibold">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-xl font-medium text-white mb-2">
                      {item.name}
                    </h4>
                    <p className="text-xs font-light text-[#FFFFEE]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#FFFFEE]/10 flex items-center justify-between text-[11px]">
                    <span className="text-[#FFFFEE]/50">Available for destination events</span>
                    <span className="text-[#FFFFEE] font-bold uppercase tracking-wider text-[10px]">Active</span>
                  </div>
                </div>
              ))}
          </div>
        </div>

      </div>
    </section>
  );
};
