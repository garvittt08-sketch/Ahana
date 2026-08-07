import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Download, ZoomIn, ZoomOut, RotateCcw, Play, Pause } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function LightboxModal({ item, items, onClose, onNavigate }) {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    setZoomLevel(1);
    setIsVideoPlaying(false);
  }, [item]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNavigate]);

  // Handle video auto ducking
  const toggleVideoPlay = () => {
    if (!videoRef.current) return;
    if (isVideoPlaying) {
      videoRef.current.pause();
      setIsVideoPlaying(false);
      window.dispatchEvent(new CustomEvent('video-stopped'));
    } else {
      videoRef.current.play();
      setIsVideoPlaying(true);
      window.dispatchEvent(new CustomEvent('video-playing'));
    }
  };

  const handleDownload = () => {
    playSound('click');
    const link = document.createElement('a');
    link.href = item.url;
    link.download = `ahana-memory-${item.id}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 md:p-8">
      {/* Top Bar Controls */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-50">
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F7E7CE]">
            {item.category || 'Luxury Memory'}
          </span>
          <span className="text-sm font-serif text-white/70">
            {item.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {item.type !== 'video' && (
            <>
              <button
                onClick={() => setZoomLevel((z) => Math.min(z + 0.3, 2.5))}
                className="p-2.5 rounded-full bg-white/10 text-white hover:bg-[#D4AF37] hover:text-black transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel((z) => Math.max(z - 0.3, 1))}
                className="p-2.5 rounded-full bg-white/10 text-white hover:bg-[#D4AF37] hover:text-black transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel(1)}
                className="p-2.5 rounded-full bg-white/10 text-white hover:bg-[#D4AF37] hover:text-black transition-colors"
                title="Reset Zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </>
          )}

          <button
            onClick={handleDownload}
            className="p-2.5 rounded-full bg-white/10 text-white hover:bg-[#D4AF37] hover:text-black transition-colors"
            title="Download"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              playSound('click');
              window.dispatchEvent(new CustomEvent('video-stopped'));
              onClose();
            }}
            className="p-2.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F7E7CE] hover:bg-[#D4AF37] hover:text-black transition-colors ml-2"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Prev / Next Nav Buttons */}
      <button
        onClick={() => onNavigate(-1)}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#D4AF37] hover:text-black transition-all"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={() => onNavigate(1)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#D4AF37] hover:text-black transition-all"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Content Viewer */}
      <div className="relative max-w-5xl max-h-[75vh] flex items-center justify-center overflow-hidden rounded-2xl border border-white/10">
        {item.type === 'video' ? (
          <div className="relative w-full h-full flex items-center justify-center bg-black">
            <video
              ref={videoRef}
              src={item.url}
              controls
              className="max-h-[75vh] w-auto object-contain rounded-xl"
              onPlay={() => {
                setIsVideoPlaying(true);
                window.dispatchEvent(new CustomEvent('video-playing'));
              }}
              onPause={() => {
                setIsVideoPlaying(false);
                window.dispatchEvent(new CustomEvent('video-stopped'));
              }}
            />
          </div>
        ) : (
          <img
            src={item.url}
            alt={item.title}
            className="max-h-[75vh] w-auto object-contain transition-transform duration-300 rounded-xl"
            style={{ transform: `scale(${zoomLevel})` }}
          />
        )}
      </div>

      {/* Bottom Caption Bar */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-xl text-center px-6 py-3 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/10">
        <h3 className="font-serif text-lg text-white font-medium mb-1">
          {item.title}
        </h3>
        <p className="font-sans text-xs text-[#CFCFCF]/80">
          {item.caption || item.memory}
        </p>
      </div>
    </div>
  );
}
