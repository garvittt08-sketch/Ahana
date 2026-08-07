import React, { useState } from 'react';
import { Mail, Sparkles, Heart } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function LuxuryLetter({ letterData }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    playSound('chime');
    setIsOpen(true);
  };

  return (
    <section className="py-28 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <span className="section-tag">Chapter IV — A Letter</span>
        <h2 className="section-heading">A Brother's Letter</h2>
        <p className="font-sans text-sm md:text-base text-[#CFCFCF]/70 max-w-xl mx-auto">
          Words written from the deepest corner of the heart.
        </p>
      </div>

      {!isOpen ? (
        /* Sealed Luxury Wax Envelope */
        <div className="flex justify-center">
          <div
            onClick={handleOpen}
            onMouseEnter={() => playSound('hover')}
            className="group relative w-full max-w-md bg-[#16161a] border border-[#D4AF37]/40 rounded-2xl p-10 text-center cursor-pointer shadow-2xl hover:border-[#D4AF37] transition-all duration-500 hover:-translate-y-2 gold-glow-lg"
          >
            {/* Wax Seal Icon */}
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-tr from-[#800000] via-[#A00000] to-[#D4AF37] p-1 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
              <div className="w-full h-full rounded-full border border-[#D4AF37]/50 flex items-center justify-center bg-[#600000]">
                <Heart className="w-8 h-8 text-[#F7E7CE] fill-current" />
              </div>
            </div>

            <h3 className="font-serif text-2xl text-[#F7E7CE] font-light mb-2">
              For {letterData.salutation || 'Ahana'}
            </h3>
            <p className="font-sans text-xs uppercase tracking-widest text-[#D4AF37]">
              Tap Wax Seal to Open Letter
            </p>
          </div>
        </div>
      ) : (
        /* Open Handwritten Letter Paper */
        <div className="relative bg-[#0d0d0f] border border-[#D4AF37]/40 rounded-3xl p-8 sm:p-14 shadow-2xl gold-glow-lg transition-all duration-700 animate-fadeIn">
          {/* Paper Gold Corner Filigree */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#D4AF37]/60" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#D4AF37]/60" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#D4AF37]/60" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#D4AF37]/60" />

          {/* Letter Date */}
          <div className="text-right mb-8">
            <span className="font-serif italic text-sm text-[#D4AF37]">
              {letterData.date}
            </span>
          </div>

          {/* Salutation */}
          <h3 className="font-serif text-3xl sm:text-4xl text-[#F7E7CE] font-light mb-8">
            {letterData.salutation}
          </h3>

          {/* Letter Body */}
          <div className="font-serif text-lg sm:text-xl text-[#E5E5E5] leading-relaxed space-y-6 font-light italic">
            {letterData.body.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Signature */}
          <div className="mt-12 pt-8 border-t border-[#D4AF37]/20 flex flex-col items-end">
            <p className="font-sans text-xs uppercase tracking-widest text-[#CFCFCF]/70 mb-2">
              {letterData.closing}
            </p>
            <p className="font-script text-3xl sm:text-4xl text-gold-gradient">
              {letterData.signature}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
