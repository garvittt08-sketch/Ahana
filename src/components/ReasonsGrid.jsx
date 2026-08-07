import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { playSound } from '../utils/sound';

export default function ReasonsGrid({ reasons }) {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleFlip = (number) => {
    playSound('flip');
    setFlippedCards((prev) => ({
      ...prev,
      [number]: !prev[number]
    }));
  };

  return (
    <section className="py-28 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="section-tag">Chapter V — Appreciation</span>
        <h2 className="section-heading">18 Reasons You're Amazing</h2>
        <p className="font-sans text-sm md:text-base text-[#CFCFCF]/70 max-w-xl mx-auto">
          Tap or hover over any card to reveal why you are so cherished and loved.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {reasons.map((item) => {
          const IconComponent = Icons[item.icon] || Icons.Sparkles;
          const isFlipped = flippedCards[item.number];

          return (
            <div
              key={item.number}
              onClick={() => toggleFlip(item.number)}
              onMouseEnter={() => playSound('hover')}
              className="flip-card-container h-56 cursor-pointer"
            >
              <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
                {/* Front Side */}
                <div className="flip-card-front p-6 flex flex-col justify-between glass-panel">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-light text-gold-gradient">
                      #{item.number < 10 ? `0${item.number}` : item.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#F7E7CE]">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-white font-medium mb-1">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[11px] uppercase tracking-widest text-[#D4AF37]">
                      Tap to flip card
                    </p>
                  </div>
                </div>

                {/* Back Side */}
                <div className="flip-card-back p-6 flex flex-col justify-between">
                  <div className="flex items-center gap-2">
                    <IconComponent className="w-4 h-4 text-[#D4AF37]" />
                    <span className="font-sans text-xs uppercase tracking-widest text-[#F7E7CE]">
                      {item.title}
                    </span>
                  </div>

                  <p className="font-sans text-sm text-[#CFCFCF] leading-relaxed">
                    "{item.desc}"
                  </p>

                  <div className="text-right">
                    <span className="font-serif italic text-xs text-[#D4AF37]">
                      Reason #{item.number}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
