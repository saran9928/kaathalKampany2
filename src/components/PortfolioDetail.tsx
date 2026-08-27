import React from 'react';
import { portfolioItems } from '../data/content';
import { ArrowLeft, Film, Compass, Calendar, MapPin } from 'lucide-react';

interface PortfolioDetailProps {
  slug: string;
  onBack: () => void;
  onOpenLightbox: (imageUrl: string, caption: string) => void;
  onOpenVRModal: () => void;
  onOpenVideoModal: (url: string) => void;
  onBookDate: () => void;
}

export const PortfolioDetail: React.FC<PortfolioDetailProps> = ({
  slug,
  onBack,
  onOpenLightbox,
  onOpenVRModal,
  onOpenVideoModal,
  onBookDate
}) => {
  const item = portfolioItems.find((p) => p.slug === slug) || portfolioItems[0];

  return (
    <article className="min-h-screen bg-[#FFFFEE] text-[#580023] pt-24 pb-36">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#580023] hover:opacity-75 transition-opacity"
        >
          <ArrowLeft size={16} />
          <span>BACK TO OUR WORK</span>
        </button>
      </div>

      {/* Story Hero Image */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <div className="relative h-[65vh] min-h-[420px] max-h-[700px] w-full overflow-hidden shadow-2xl border border-[#580023]/10">
          <img
            src={item.coverImage}
            alt={item.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-[#FFFFEE]">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-widest mb-3 opacity-90">
              <span className="flex items-center gap-1.5 bg-[#580023] px-3 py-1 text-white">
                {item.category}
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={14} />
                {item.location}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {item.date}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-white mb-4">
              {item.title}
            </h1>

            <p className="font-serif text-xl sm:text-2xl italic text-[#FFFFEE]/90 max-w-3xl font-light">
              "{item.shortDescription}"
            </p>
          </div>
        </div>
      </div>

      {/* Story Narrative & Metadata Section */}
      <div className="max-w-4xl mx-auto px-6 lg:px-12 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-[#580023]/15 pb-16">
          <div className="md:col-span-2 space-y-6">
            <h2 className="font-serif text-3xl font-medium text-[#580023]">
              The Story
            </h2>
            <p className="text-base md:text-lg font-light text-[#580023]/85 leading-relaxed font-serif">
              {item.fullStory}
            </p>
          </div>

          <div className="space-y-6 bg-[#580023]/5 p-6 border border-[#580023]/10 h-fit">
            <h3 className="text-xs uppercase tracking-mega font-bold text-[#580023]/70">
              SERVICES PROVIDED
            </h3>
            <ul className="space-y-2 text-xs uppercase tracking-wider font-semibold">
              {item.servicesProvided.map((service, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#580023]" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>

            {/* Media Triggers */}
            <div className="pt-4 border-t border-[#580023]/15 space-y-3">
              {item.videoUrl && (
                <button
                  onClick={() => onOpenVideoModal(item.videoUrl!)}
                  className="w-full py-2.5 bg-[#580023] text-[#FFFFEE] text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#3a0017] transition-colors"
                >
                  <Film size={14} />
                  <span>PLAY CINEMATIC FILM</span>
                </button>
              )}

              {item.hasVR && (
                <button
                  onClick={onOpenVRModal}
                  className="w-full py-2.5 border border-[#580023] text-[#580023] text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#580023]/10 transition-colors"
                >
                  <Compass size={14} />
                  <span>360° VR EXPERIENCE</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Visual Story Gallery */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-24">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 block mb-2">
            VISUAL ARCHIVE
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium">
            Moments From The Day
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {item.galleryImages.map((img, idx) => (
            <div
              key={idx}
              className="group relative cursor-pointer img-zoom-container bg-black shadow-lg overflow-hidden"
              onClick={() => onOpenLightbox(img.url, img.caption)}
            >
              <img
                src={img.url}
                alt={img.caption}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                <p className="font-serif italic text-sm text-[#FFFFEE]">{img.caption}</p>
                <span className="text-[10px] font-bold uppercase tracking-widest mt-2 text-[#FFFFEE]/70">
                  CLICK TO ENLARGE
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Call to Action */}
      <div className="max-w-4xl mx-auto px-6 text-center bg-[#580023] text-[#FFFFEE] p-12 md:p-16">
        <h3 className="font-serif text-3xl sm:text-4xl font-medium mb-4">
          Planning A Similar Celebration?
        </h3>
        <p className="text-sm md:text-base font-light text-[#FFFFEE]/80 max-w-xl mx-auto mb-8">
          Let's discuss how we can document your story with cinematic artistry.
        </p>
        <button
          onClick={onBookDate}
          className="px-8 py-4 bg-[#FFFFEE] text-[#580023] font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors shadow-lg"
        >
          BOOK YOUR DATE
        </button>
      </div>
    </article>
  );
};
