import React from 'react';
import { contactInfo } from '../data/content';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  if (!contactInfo.whatsappNumber) return null;

  const message = encodeURIComponent(
    "Hi The Kaathal Kampany, I'm interested in your event photography and film services. I'd like to know more about availability and packages."
  );

  const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 p-4 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      aria-label="Chat on WhatsApp with The Kaathal Kampany"
    >
      <MessageCircle size={26} className="fill-current" />
      
      {/* Tooltip on Desktop Hover */}
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out text-xs font-bold uppercase tracking-widest pl-0 group-hover:pl-2">
        Chat With Us
      </span>
    </a>
  );
};
