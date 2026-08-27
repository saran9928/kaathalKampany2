import React from 'react';

export const Introduction: React.FC = () => {
  return (
    <section className="py-24 md:py-36 bg-[#FFFFEE] text-[#580023] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Editorial Text Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 mb-4 inline-block">
              MORE THAN A MOMENT
            </span>
            
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.12] mb-8">
              More Than Just Capturing Moments.
            </h2>
            
            <div className="space-y-6 text-base md:text-lg font-light text-[#580023]/85 leading-relaxed border-l-2 border-[#580023]/20 pl-6 my-2">
              <p className="font-serif text-xl md:text-2xl italic text-[#580023]/90">
                Every event has its own rhythm.
              </p>
              <ul className="space-y-3 font-light text-base md:text-lg">
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#580023]" />
                  <span>The nervous smiles before the ceremony.</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#580023]" />
                  <span>The laughter nobody planned.</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#580023]" />
                  <span>The people who travelled miles to be there.</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#580023]" />
                  <span>The little moments that happen between the big ones.</span>
                </li>
              </ul>
              <p className="font-medium text-[#580023] pt-2">
                We capture all of it.
              </p>
            </div>

            <p className="mt-8 text-sm md:text-base font-light text-[#580023]/80 leading-relaxed max-w-xl">
              <strong className="font-semibold text-[#580023]">The Kaathal Kampany</strong> is an event photography and film studio creating timeless visual stories for weddings, corporate events, celebrations and destination events across India.
            </p>
          </div>

          {/* Editorial Asymmetric Image Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 img-zoom-container shadow-2xl border border-[#580023]/10">
              <img
                src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200"
                alt="Editorial Event Moment"
                className="w-full h-[480px] md:h-[580px] object-cover"
              />
            </div>
            
            {/* Secondary Accent Overlay Image */}
            <div className="hidden sm:block absolute -bottom-10 -left-10 z-20 w-3/5 h-64 img-zoom-container shadow-2xl border-4 border-[#FFFFEE]">
              <img
                src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=800"
                alt="Candid Celebration Portrait"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative Burgundy Frame Line */}
            <div className="absolute -top-6 -right-6 w-full h-full border border-[#580023]/20 pointer-events-none -z-0" />
          </div>

        </div>
      </div>
    </section>
  );
};
