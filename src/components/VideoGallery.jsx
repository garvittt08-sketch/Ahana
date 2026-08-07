import React from 'react';
import { Play, Clock } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function VideoGallery({ videos, onSelectVideo }) {
  return (
    <section className="py-28 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="section-tag">Chapter VI — Cinema</span>
        <h2 className="section-heading">Video Memories</h2>
        <p className="font-sans text-sm md:text-base text-[#CFCFCF]/70 max-w-xl mx-auto">
          High-definition video moments preserving her energy and smiles.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map((vid) => (
          <div
            key={vid.id}
            onClick={() => {
              playSound('click');
              onSelectVideo(vid);
            }}
            onMouseEnter={() => playSound('hover')}
            className="glass-panel glass-panel-hover p-4 cursor-pointer group rounded-2xl"
          >
            <div className="relative aspect-video rounded-xl overflow-hidden mb-4 border border-[#D4AF37]/20 bg-[#121214]">
              {/* Actual Video First Frame as Thumbnail */}
              <video
                src={vid.videoUrl}
                preload="metadata"
                muted
                playsInline
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
              />

              <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
                <div className="w-14 h-14 rounded-full bg-[#090909]/80 border border-[#D4AF37] flex items-center justify-center text-[#F7E7CE] group-hover:scale-110 transition-transform gold-glow-sm">
                  <Play className="w-6 h-6 fill-current ml-1" />
                </div>
              </div>

              <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] text-[#F7E7CE] flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{vid.duration}</span>
              </div>
            </div>

            <h3 className="font-serif text-xl text-white font-medium mb-1">
              {vid.title}
            </h3>
            <p className="font-sans text-xs text-[#CFCFCF]/80">
              {vid.subtitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
