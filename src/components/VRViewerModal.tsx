import React, { useState } from 'react';
import { X, RotateCcw, RotateCw, Compass } from 'lucide-react';

interface VRViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VRViewerModal: React.FC<VRViewerModalProps> = ({ isOpen, onClose }) => {
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);

  if (!isOpen) return null;

  const handleRotateLeft = () => setRotation(r => r - 45);
  const handleRotateRight = () => setRotation(r => r + 45);
  const handleReset = () => {
    setRotation(0);
    setZoom(1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 text-[#FFFFEE] flex flex-col justify-between p-4 md:p-8 animate-fade-in backdrop-blur-md">
      {/* Top Bar */}
      <div className="flex items-center justify-between z-10 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#580023] rounded-full text-white">
            <Compass size={20} className="animate-spin" style={{ animationDuration: '10s' }} />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-white">360° VR Immersive Viewer Demo</h3>
            <span className="text-[10px] uppercase tracking-widest text-[#FFFFEE]/60">Drag or use controls to rotate venue view</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-2 text-white hover:opacity-75 focus:outline-none"
          aria-label="Close VR Viewer"
        >
          <X size={28} />
        </button>
      </div>

      {/* Main Interactive Panorama Canvas Container */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden my-4 bg-zinc-950 border border-white/10">
        <div
          className="w-full h-full flex items-center justify-center transition-transform duration-500 ease-out cursor-grab active:cursor-grabbing"
          style={{
            transform: `scale(${zoom}) rotate(${rotation}deg)`
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1800"
            alt="360 VR Event Panorama"
            className="w-full h-full object-cover min-w-[120%]"
          />
        </div>

        {/* 360 Overlay Badge */}
        <div className="absolute top-6 left-6 px-4 py-2 bg-black/70 backdrop-blur-md text-xs uppercase tracking-widest font-semibold border border-white/20">
          360° SPATIAL CAPTURE · KERALA MANDAP
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={handleRotateLeft}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
          >
            <RotateCcw size={14} /> ROTATE LEFT
          </button>
          <button
            onClick={handleRotateRight}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
          >
            <RotateCw size={14} /> ROTATE RIGHT
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-2 border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10"
          >
            RESET VIEW
          </button>
        </div>

        <p className="text-xs text-[#FFFFEE]/60 font-light hidden md:block">
          Compatible with VR Headsets, Oculus, Apple Vision Pro & Interactive Touchscreens
        </p>
      </div>
    </div>
  );
};
