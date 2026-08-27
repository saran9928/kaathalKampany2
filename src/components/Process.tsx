import React from 'react';

export const Process: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Tell Us About Your Event",
      description: "Share your date, location and what you're planning. Whether an intimate gathering or a multi-day celebration, we start by getting to know your vision."
    },
    {
      number: "02",
      title: "Let's Plan The Coverage",
      description: "We'll understand your event timeline, rituals, and guest dynamics to shape the perfect photography, drone, and film coverage package."
    },
    {
      number: "03",
      title: "We Capture The Moments",
      description: "Our team documents the event naturally while staying attentive to the quiet glances, ritual nuances, and celebration chaos."
    },
    {
      number: "04",
      title: "We Craft Your Story",
      description: "Your photographs and films are carefully hand-graded, sound-mastered, and edited into something you'll want to revisit for decades."
    }
  ];

  return (
    <section className="py-24 md:py-36 bg-[#FFFFEE] text-[#580023] relative overflow-hidden border-t border-[#580023]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 mb-3">
            THE EXPERIENCE
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight">
            From Your Day To Your Story.
          </h2>
          <div className="w-16 h-[1px] bg-[#580023]/30 mt-6" />
        </div>

        {/* 4 Steps Grid with Large Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative p-8 bg-white/60 border border-[#580023]/15 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              {/* Large Styled Number */}
              <div>
                <span className="font-serif text-6xl md:text-7xl font-light text-[#580023]/25 block mb-4 leading-none">
                  {step.number}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#580023] mb-4">
                  {step.title}
                </h3>
                <p className="text-sm font-light text-[#580023]/80 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Decorative accent dot */}
              <div className="mt-8 pt-4 border-t border-[#580023]/10 flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-[#580023]/60">
                <span>STEP {step.number}</span>
                <span className="w-2 h-2 rounded-full bg-[#580023]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
