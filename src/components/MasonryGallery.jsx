import React, { useState } from 'react';
import { Play, Maximize2 } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function MasonryGallery({ items, onOpenLightbox }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Portraits', 'Style', 'Cinematic', 'Memories', 'Celebration'];

  const filteredItems = activeCategory === 'All'
    ? items
    : items.filter((item) => item.category === activeCategory);

  return (
    <section className="py-28 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="section-tag">Chapter II — Gallery</span>
        <h2 className="section-heading">The Luxury Gallery</h2>
        <p className="font-sans text-sm md:text-base text-[#CFCFCF]/70 max-w-xl mx-auto mb-10">
          A curated collection of timeless photographs and cinematic video memories.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playSound('click');
                setActiveCategory(cat);
              }}
              onMouseEnter={() => playSound('hover')}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#F7E7CE] text-black font-semibold shadow-lg gold-glow-sm'
                  : 'bg-white/5 border border-white/10 text-[#CFCFCF] hover:border-[#D4AF37]/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            onClick={() => {
              playSound('click');
              onOpenLightbox(item, index);
            }}
            onMouseEnter={() => playSound('hover')}
            className="break-inside-avoid relative group cursor-pointer glass-panel p-2 rounded-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-[#D4AF37]/60 overflow-hidden"
          >
            <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#121214]">
              {item.type === 'video' ? (
                <>
                  {/* Real Video First Frame Cover */}
                  <video
                    src={item.url}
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
                </>
              ) : (
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
              )}

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F7E7CE]">
                    {item.category}
                  </span>
                  <Maximize2 className="w-4 h-4 text-[#F7E7CE]" />
                </div>
                <h4 className="font-serif text-xl text-white font-medium mb-1">
                  {item.title}
                </h4>
                <p className="font-sans text-xs text-[#CFCFCF]/80 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
