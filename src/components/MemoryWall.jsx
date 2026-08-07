import React from 'react';
import { Sparkles, Maximize2 } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function MemoryWall({ items, onSelectPhoto }) {
  return (
    <section className="py-28 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="section-tag">Chapter VII — Memory Wall</span>
        <h2 className="section-heading">Interactive Floating Canvas</h2>
        <p className="font-sans text-sm md:text-base text-[#CFCFCF]/70 max-w-xl mx-auto">
          An organic floating photo cloud. Move your cursor to feel the dynamic depth.
        </p>
      </div>

      <div className="relative min-h-[500px] flex flex-wrap items-center justify-center gap-8 p-6">
        {items.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => {
              playSound('click');
              onSelectPhoto(item, idx);
            }}
            onMouseEnter={() => playSound('hover')}
            className="group cursor-pointer transition-all duration-500 hover:scale-110 hover:z-30 hover:shadow-2xl"
            style={{
              transform: `rotate(${item.rotation}deg)`,
              maxWidth: item.size === 'large' ? '280px' : item.size === 'medium' ? '220px' : '180px'
            }}
          >
            <div className="p-3 bg-[#141416] border border-[#D4AF37]/30 rounded-2xl shadow-xl glass-panel-hover">
              <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Maximize2 className="w-5 h-5 text-white" />
                </div>
              </div>

              <div className="text-center">
                <p className="font-serif italic text-sm text-[#F7E7CE]">
                  {item.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
