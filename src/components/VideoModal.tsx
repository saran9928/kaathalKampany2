import React from 'react';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  videoUrl: string;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, videoUrl, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 text-white flex items-center justify-center p-4 md:p-10 animate-fade-in backdrop-blur-md">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 p-3 text-white hover:opacity-75 focus:outline-none bg-black/40 rounded-full"
        aria-label="Close Video Player"
      >
        <X size={28} />
      </button>

      <div className="relative w-full max-w-5xl aspect-video bg-black shadow-2xl border border-white/20">
        <video
          src={videoUrl}
          controls
          autoPlay
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
};
