import React, { useState } from 'react';
import { testimonialsData } from '../data/content';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const activeTestimonials = testimonialsData.filter(t => t.isActive);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (activeTestimonials.length === 0) return null;

  const current = activeTestimonials[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? activeTestimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === activeTestimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 md:py-36 bg-[#FFFFEE] text-[#580023] relative overflow-hidden border-t border-[#580023]/10">
      <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
        <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 mb-3 block">
          TESTIMONIALS
        </span>

        <h2 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight mb-16">
          Loved By The People We Capture.
        </h2>

        {/* Testimonial Quote Box */}
        <div className="relative bg-white/80 border border-[#580023]/15 p-8 md:p-16 shadow-xl text-center max-w-4xl mx-auto">
          <Quote size={40} className="text-[#580023]/20 mx-auto mb-6" />

          <p className="font-serif text-2xl sm:text-3xl lg:text-4xl italic font-light text-[#580023] leading-relaxed mb-8">
            "{current.quote}"
          </p>

          <div className="flex flex-col items-center justify-center gap-3">
            {current.image && (
              <img
                src={current.image}
                alt={current.clientName}
                className="w-14 h-14 rounded-full object-cover border-2 border-[#580023]"
              />
            )}

            <div>
              <h4 className="font-serif text-xl font-bold text-[#580023]">
                {current.clientName}
              </h4>
              <p className="text-xs uppercase tracking-widest text-[#580023]/70">
                {current.eventType} · {current.location}
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          {activeTestimonials.length > 1 && (
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={handlePrev}
                className="p-3 border border-[#580023]/20 text-[#580023] hover:bg-[#580023] hover:text-[#FFFFEE] transition-colors rounded-full"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="text-xs font-semibold tracking-widest text-[#580023]/60">
                {currentIndex + 1} / {activeTestimonials.length}
              </span>

              <button
                onClick={handleNext}
                className="p-3 border border-[#580023]/20 text-[#580023] hover:bg-[#580023] hover:text-[#FFFFEE] transition-colors rounded-full"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
