import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxProps {
  isOpen: boolean;
  imageUrl: string;
  caption?: string;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasMultiple?: boolean;
}

export const Lightbox: React.FC<LightboxProps> = ({
  isOpen,
  imageUrl,
  caption,
  onClose,
  onPrev,
  onNext,
  hasMultiple = false
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 text-[#FFFFEE] flex items-center justify-center p-4 md:p-10 animate-fade-in backdrop-blur-md">
      {/* Top Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 p-3 text-white hover:opacity-75 focus:outline-none bg-black/40 rounded-full"
        aria-label="Close Lightbox"
      >
        <X size={28} />
      </button>

      {/* Main Image View */}
      <div className="relative max-w-6xl max-h-[85vh] flex flex-col items-center justify-center">
        <img
          src={imageUrl}
          alt={caption || 'Enlarged photo view'}
          className="max-w-full max-h-[75vh] object-contain shadow-2xl border border-white/10"
        />

        {caption && (
          <p className="mt-4 text-center font-serif text-lg italic text-[#FFFFEE]/90 max-w-2xl">
            {caption}
          </p>
        )}
      </div>

      {/* Navigation Arrows */}
      {hasMultiple && onPrev && (
        <button
          onClick={onPrev}
          className="absolute left-6 top-1/2 -translate-y-1/2 p-4 text-white bg-black/50 hover:bg-black/80 transition-colors rounded-full focus:outline-none"
          aria-label="Previous Image"
        >
          <ChevronLeft size={28} />
        </button>
      )}

      {hasMultiple && onNext && (
        <button
          onClick={onNext}
          className="absolute right-6 top-1/2 -translate-y-1/2 p-4 text-white bg-black/50 hover:bg-black/80 transition-colors rounded-full focus:outline-none"
          aria-label="Next Image"
        >
          <ChevronRight size={28} />
        </button>
      )}
    </div>
  );
};
