import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function FeaturedCarousel({ items }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [items.length]);

  const prevSlide = () => {
    playSound('click');
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    playSound('click');
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const activeItem = items[currentIndex];

  return (
    <section className="py-28 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="section-tag">Chapter III — Featured</span>
        <h2 className="section-heading">Spotlight Memories</h2>
        <p className="font-sans text-sm md:text-base text-[#CFCFCF]/70 max-w-xl mx-auto">
          Unforgettable moments captured in panoramic cinematic beauty.
        </p>
      </div>

      <div className="relative rounded-3xl overflow-hidden glass-panel border border-[#D4AF37]/30 shadow-2xl min-h-[480px] flex items-center">
        {/* Background Image with Parallax Transition */}
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover brightness-[0.4]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-black/40 to-transparent" />
          </div>
        ))}

        {/* Slide Content */}
        <div className="relative z-10 p-8 sm:p-14 max-w-2xl text-left">
          <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#F7E7CE] mb-6">
            <Quote className="w-5 h-5" />
          </div>

          <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-white font-light italic leading-snug mb-6">
            "{activeItem.quote}"
          </p>

          <div className="border-l-2 border-[#D4AF37] pl-4">
            <h3 className="font-serif text-xl text-[#F7E7CE] font-medium">
              {activeItem.title}
            </h3>
            <p className="font-sans text-xs uppercase tracking-widest text-[#CFCFCF]/70">
              {activeItem.subtitle}
            </p>
          </div>
        </div>

        {/* Controls & Pagination */}
        <div className="absolute bottom-8 right-8 z-20 flex items-center gap-4">
          <button
            onClick={prevSlide}
            onMouseEnter={() => playSound('hover')}
            className="w-12 h-12 rounded-full bg-black/60 border border-[#D4AF37]/40 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:text-black transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  playSound('click');
                  setCurrentIndex(idx);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === currentIndex
                    ? 'w-8 bg-[#D4AF37]'
                    : 'bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            onMouseEnter={() => playSound('hover')}
            className="w-12 h-12 rounded-full bg-black/60 border border-[#D4AF37]/40 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:text-black transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
