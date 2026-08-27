import React from 'react';
import { contactInfo } from '../data/content';
import { Instagram, Youtube, Facebook, PhoneCall } from 'lucide-react';

interface FooterProps {
  setActivePage: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage }) => {
  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Our Work', id: 'work' },
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <footer className="bg-[#FFFFEE] text-[#580023] border-t border-[#580023]/15 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-12 text-center md:text-left mb-16">
          
          {/* Brand Info & Logo */}
          <div className="flex flex-col items-center md:items-start max-w-sm">
            <button
              onClick={() => {
                setActivePage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 mb-4 text-left focus:outline-none"
            >
              <img src="/assets/logo.svg" alt="The Kaathal Kampany Logo" className="w-12 h-12" />
              <div>
                <h3 className="font-serif text-xl font-bold leading-none">
                  {contactInfo.companyName}
                </h3>
                <span className="text-[10px] uppercase tracking-widest text-[#580023]/70 block mt-1">
                  {contactInfo.descriptor}
                </span>
              </div>
            </button>
            <p className="text-xs font-light text-[#580023]/80 leading-relaxed font-serif italic">
              "We don't just capture what happened. We capture how it felt."
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col items-center md:items-start">
            <span className="text-[10px] uppercase tracking-mega font-bold text-[#580023]/60 mb-4">
              EXPLORE
            </span>
            <nav className="flex flex-wrap justify-center md:justify-start gap-6 text-xs font-semibold uppercase tracking-widest">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActivePage(link.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:opacity-70 transition-opacity"
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center md:items-start">
            <span className="text-[10px] uppercase tracking-mega font-bold text-[#580023]/60 mb-4">
              CONNECT
            </span>
            <div className="flex items-center gap-4">
              {contactInfo.instagramUrl && (
                <a
                  href={contactInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#580023]/5 rounded-full hover:bg-[#580023] hover:text-[#FFFFEE] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
              )}
              {contactInfo.youtubeUrl && (
                <a
                  href={contactInfo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#580023]/5 rounded-full hover:bg-[#580023] hover:text-[#FFFFEE] transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube size={18} />
                </a>
              )}
              {contactInfo.facebookUrl && (
                <a
                  href={contactInfo.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#580023]/5 rounded-full hover:bg-[#580023] hover:text-[#FFFFEE] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
              )}
              {contactInfo.whatsappNumber && (
                <a
                  href={`https://wa.me/${contactInfo.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#580023]/5 rounded-full hover:bg-[#580023] hover:text-[#FFFFEE] transition-colors"
                  aria-label="WhatsApp"
                >
                  <PhoneCall size={18} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Rights & Brand Tagline */}
        <div className="border-t border-[#580023]/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#580023]/70 gap-4">
          <p>© {new Date().getFullYear()} {contactInfo.companyName}. All rights reserved.</p>
          <p className="font-serif italic text-sm text-[#580023]/80">
            Made with love, stories & a little bit of chaos.
          </p>
        </div>
      </div>
    </footer>
  );
};
