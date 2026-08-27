import React from 'react';

export const EmotionalStory: React.FC = () => {
  return (
    <section className="py-24 md:py-36 bg-[#FFFFEE] text-[#580023] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Imagery Side */}
          <div className="lg:col-span-6 relative order-2 lg:order-1">
            <div className="relative z-10 img-zoom-container shadow-2xl border border-[#580023]/10">
              <img
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200"
                alt="Emotional Wedding Detail"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
            </div>

            {/* Decorative Quote Badge */}
            <div className="absolute -bottom-8 -right-4 md:-right-8 z-20 bg-[#580023] text-[#FFFFEE] p-6 md:p-8 max-w-xs shadow-2xl border border-[#FFFFEE]/20">
              <p className="font-serif italic text-lg leading-snug">
                "Someday, these little things will be the memories that matter most."
              </p>
            </div>
          </div>

          {/* Text Story Side */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 mb-4 block">
              THE WAY WE SEE IT
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1] mb-8">
              Because The Little Things Matter.
            </h2>

            <div className="space-y-4 font-serif text-xl md:text-2xl font-light text-[#580023]/90 leading-relaxed border-l-2 border-[#580023]/30 pl-6 my-2">
              <p className="font-semibold text-2xl text-[#580023]">
                We don't only look for the big moments.
              </p>
              <p>We look for the glance before the smile.</p>
              <p>The tear nobody noticed.</p>
              <p>The laughter between friends.</p>
              <p>The hands holding each other.</p>
              <p>The chaos behind the celebration.</p>
            </div>

            <p className="mt-8 text-base md:text-lg font-serif italic text-[#580023] border-t border-[#580023]/15 pt-6">
              Because someday, these little things will be the memories that matter most.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
