import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { contactInfo } from '../data/content';

interface HeaderProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isTransparent?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ activePage, setActivePage, isTransparent = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Our Work', id: 'work' },
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Determine dark vs light mode for header styling
  const isDarkOverlay = isTransparent && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FFFFEE]/95 backdrop-blur-md py-4 border-b border-[#580023]/10 shadow-sm text-[#580023]'
            : isDarkOverlay
            ? 'bg-gradient-to-b from-black/60 via-black/30 to-transparent py-6 text-[#FFFFEE]'
            : 'bg-transparent py-6 text-[#580023]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#580023] rounded-sm"
            aria-label="The Kaathal Kampany Home"
          >
            <img
              src={isDarkOverlay ? '/assets/logo-light.svg' : '/assets/logo.svg'}
              alt="The Kaathal Kampany Logo"
              className="w-11 h-11 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-tight leading-none">
                The Kaathal Kampany
              </span>
              <span
                className={`text-[9px] uppercase tracking-widest font-semibold mt-1 ${
                  isDarkOverlay ? 'text-[#FFFFEE]/80' : 'text-[#580023]/70'
                }`}
              >
                {contactInfo.descriptor}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative py-1 transition-colors duration-300 focus:outline-none ${
                    isActive
                      ? isDarkOverlay
                        ? 'text-white font-bold'
                        : 'text-[#580023] font-bold'
                      : isDarkOverlay
                      ? 'text-[#FFFFEE]/80 hover:text-white'
                      : 'text-[#580023]/70 hover:text-[#580023]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-0 w-full h-[2px] rounded-full transition-all duration-300 ${
                        isDarkOverlay ? 'bg-[#FFFFEE]' : 'bg-[#580023]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* CTA Button Desktop */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavClick('contact')}
              className={`px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-all duration-300 border ${
                isDarkOverlay
                  ? 'bg-[#FFFFEE] text-[#580023] border-[#FFFFEE] hover:bg-transparent hover:text-[#FFFFEE]'
                  : 'bg-[#580023] text-[#FFFFEE] border-[#580023] hover:bg-[#3a0017] hover:border-[#3a0017] shadow-md'
              }`}
            >
              BOOK YOUR DATE
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-md focus:outline-none ${
              isDarkOverlay ? 'text-white' : 'text-[#580023]'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-[#580023] text-[#FFFFEE] flex flex-col justify-between p-8 transition-all duration-500 md:hidden ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/assets/logo-light.svg" alt="The Kaathal Kampany Logo" className="w-10 h-10" />
            <span className="font-serif text-lg font-bold">The Kaathal Kampany</span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 text-white hover:opacity-80"
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
        </div>

        <nav className="flex flex-col items-center justify-center gap-6 my-auto text-center">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`font-serif text-3xl font-medium tracking-wide transition-colors ${
                activePage === link.id ? 'text-white underline underline-offset-8 decoration-1' : 'text-[#FFFFEE]/70 hover:text-white'
              }`}
            >
              {link.name}
            </button>
          ))}
          
          <button
            onClick={() => handleNavClick('contact')}
            className="mt-6 w-full max-w-xs py-4 bg-[#FFFFEE] text-[#580023] font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors"
          >
            BOOK YOUR DATE
          </button>
        </nav>

        <div className="text-center text-xs text-[#FFFFEE]/60 border-t border-[#FFFFEE]/15 pt-6">
          <p className="font-serif italic text-sm">"We don't just capture what happened. We capture how it felt."</p>
          <p className="mt-2 text-[10px] uppercase tracking-widest">Weddings · Corporate · Celebrations · Destination Events</p>
        </div>
      </div>
    </>
  );
};
