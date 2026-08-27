import React from 'react';
import { ContactForm } from '../components/ContactForm';
import { contactInfo } from '../data/content';
import { SEO } from '../components/SEO';
import { Mail, MessageCircle, MapPin, Instagram, Youtube, PhoneCall } from 'lucide-react';

interface ContactPageProps {
  preselectedService?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ preselectedService }) => {
  return (
    <div className="pt-24 min-h-screen bg-[#FFFFEE] text-[#580023] pb-24">
      <SEO title="Book Your Date | The Kaathal Kampany" description="Contact The Kaathal Kampany for wedding films, event photography, VR experiences and drone visuals across India." />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 mb-3 block">
                BOOKING & ENQUIRIES
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight mb-4">
                Let's Capture Your Day.
              </h1>
              <p className="text-base text-[#580023]/80 font-light leading-relaxed">
                Whether you're planning a wedding in Kerala, a destination celebration in Goa, or a grand gala in Rajasthan, we'd love to hear your story.
              </p>
            </div>

            {/* Contact Details Card */}
            <div className="p-8 bg-[#580023] text-[#FFFFEE] shadow-xl space-y-6">
              <div className="flex items-center gap-3 border-b border-[#FFFFEE]/15 pb-4">
                <img src="/assets/logo-light.svg" alt="The Kaathal Kampany Logo" className="w-10 h-10" />
                <div>
                  <h3 className="font-serif text-xl font-bold leading-none">{contactInfo.companyName}</h3>
                  <span className="text-[10px] uppercase tracking-widest text-[#FFFFEE]/70 mt-1 block">{contactInfo.descriptor}</span>
                </div>
              </div>

              <div className="space-y-4 text-xs font-light text-[#FFFFEE]/90">
                {contactInfo.email && (
                  <div className="flex items-center gap-3">
                    <Mail size={16} className="text-[#FFFFEE]/70 shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest text-[#FFFFEE]/50">Email</span>
                      <a href={`mailto:${contactInfo.email}`} className="hover:underline font-semibold">{contactInfo.email}</a>
                    </div>
                  </div>
                )}

                {contactInfo.whatsappNumber && (
                  <div className="flex items-center gap-3">
                    <MessageCircle size={16} className="text-[#FFFFEE]/70 shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest text-[#FFFFEE]/50">WhatsApp</span>
                      <a href={`https://wa.me/${contactInfo.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:underline font-semibold">
                        +{contactInfo.whatsappNumber}
                      </a>
                    </div>
                  </div>
                )}

                {contactInfo.phone && (
                  <div className="flex items-center gap-3">
                    <PhoneCall size={16} className="text-[#FFFFEE]/70 shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest text-[#FFFFEE]/50">Phone</span>
                      <a href={`tel:${contactInfo.phone}`} className="hover:underline font-semibold">{contactInfo.phone}</a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 border-t border-[#FFFFEE]/15 pt-4">
                  <MapPin size={16} className="text-[#FFFFEE]/70 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-[#FFFFEE]/50">Coverage</span>
                    <p className="text-[#FFFFEE]/80 leading-relaxed">
                      Available across India & worldwide for destination events.
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-[#FFFFEE]/15 flex items-center gap-4">
                {contactInfo.instagramUrl && (
                  <a href={contactInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors" aria-label="Instagram">
                    <Instagram size={18} />
                  </a>
                )}
                {contactInfo.youtubeUrl && (
                  <a href={contactInfo.youtubeUrl} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors" aria-label="YouTube">
                    <Youtube size={18} />
                  </a>
                )}
              </div>
            </div>

            {/* Microcopy Quote */}
            <div className="p-6 border border-[#580023]/15 italic font-serif text-sm text-[#580023]/80">
              "Your day happens once. Your memories don't have to."
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm preselectedService={preselectedService} />
          </div>

        </div>
      </div>
    </div>
  );
};
