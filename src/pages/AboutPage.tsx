import React from 'react';
import { Coverage } from '../components/Coverage';
import { FinalCTA } from '../components/FinalCTA';
import { SEO } from '../components/SEO';
import { Heart, Camera, Film, Compass } from 'lucide-react';

interface AboutPageProps {
  onNavigatePage: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigatePage }) => {
  return (
    <div className="pt-24 min-h-screen bg-[#FFFFEE] text-[#580023]">
      <SEO title="About Us | The Kaathal Kampany" description="Learn about The Kaathal Kampany - an event photography & film studio documenting celebrations across India." />

      {/* Editorial About Hero */}
      <section className="py-16 md:py-24 max-w-5xl mx-auto px-6 lg:px-12 text-center">
        <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 mb-4 block">
          OUR PHILOSOPHY
        </span>

        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight mb-8">
          WE ARE THE KAATHAL KAMPANY.
        </h1>

        <div className="p-8 md:p-12 bg-[#580023] text-[#FFFFEE] shadow-2xl relative">
          <Heart size={36} className="text-[#FFFFEE]/30 mx-auto mb-6" />
          
          <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-6">
            Kaathal is about love.
          </h2>

          <div className="space-y-4 font-serif text-xl sm:text-2xl font-light leading-relaxed text-[#FFFFEE]/95 max-w-2xl mx-auto">
            <p>And love is everywhere at an event.</p>
            <p className="italic">Between two people.</p>
            <p className="italic">Between families.</p>
            <p className="italic">Between old friends.</p>
            <p className="italic">Between people meeting for the first time.</p>
            <p className="font-medium text-2xl pt-2">That's what we want to capture.</p>
          </div>
        </div>
      </section>

      {/* Main Studio Intro Narrative */}
      <section className="py-16 max-w-4xl mx-auto px-6 lg:px-12 border-t border-[#580023]/15">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 space-y-6 text-base md:text-lg font-light text-[#580023]/85 leading-relaxed font-serif">
            <p className="text-2xl text-[#580023] font-medium leading-snug">
              The Kaathal Kampany is a team of photographers, filmmakers and visual storytellers documenting weddings, corporate events and celebrations across India.
            </p>
            <p>
              We believe great photography doesn't come from forcing poses or interrupting natural flow. It comes from acute observation — watching for the quiet glances, unscripted tears, and genuine laughter that happen between the big moments.
            </p>
            <p>
              Whether we're setting up a 360° VR rig inside a traditional South Indian mandap or capturing aerial drone perspectives over a beachside reception, our objective remains singular: preserving memories with cinematic timelessness.
            </p>
          </div>

          <div className="md:col-span-5 img-zoom-container shadow-xl border border-[#580023]/10">
            <img
              src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&q=80&w=800"
              alt="The Kaathal Kampany Creative Crew at work"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Core Studio Pillars */}
      <section className="py-20 bg-[#580023]/5 border-t border-b border-[#580023]/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 block mb-2">
              WHY WE DO WHAT WE DO
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium">
              Our Visual Commitments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-[#FFFFEE] border border-[#580023]/15 shadow-sm">
              <Camera className="w-8 h-8 text-[#580023] mb-4" />
              <h3 className="font-serif text-2xl font-medium mb-3">Authentic Emotion</h3>
              <p className="text-xs font-light text-[#580023]/80 leading-relaxed">
                We prioritize candid human connection over rigid posing, ensuring every photograph evokes the true feeling of the day.
              </p>
            </div>

            <div className="p-8 bg-[#FFFFEE] border border-[#580023]/15 shadow-sm">
              <Film className="w-8 h-8 text-[#580023] mb-4" />
              <h3 className="font-serif text-2xl font-medium mb-3">Cinematic Editing</h3>
              <p className="text-xs font-light text-[#580023]/80 leading-relaxed">
                Every film is custom color-graded and sound-mastered with original musical scoring that matches your event's rhythm.
              </p>
            </div>

            <div className="p-8 bg-[#FFFFEE] border border-[#580023]/15 shadow-sm">
              <Compass className="w-8 h-8 text-[#580023] mb-4" />
              <h3 className="font-serif text-2xl font-medium mb-3">Next-Gen VR & Drone</h3>
              <p className="text-xs font-light text-[#580023]/80 leading-relaxed">
                We bring 360° VR spatial video and aerial drone technology so you can relive your event from every dimension.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Coverage Callout */}
      <Coverage onTalkClick={() => onNavigatePage('contact')} />

      {/* Final CTA */}
      <FinalCTA
        onStartConversation={() => onNavigatePage('contact')}
        onViewWork={() => onNavigatePage('work')}
      />
    </div>
  );
};
