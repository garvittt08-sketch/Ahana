import React, { useState } from 'react';
import { Heart, X, Sparkles } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function SecretHeartModal({ secretData }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => {
    playSound('chime');
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Floating Secret Heart Trigger Button */}
      <button
        onClick={toggleModal}
        onMouseEnter={() => playSound('hover')}
        className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-[#121214]/80 border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all shadow-xl gold-glow-sm hover:scale-110"
        title="Secret Memory Vault"
      >
        <Heart className="w-5 h-5 fill-current animate-pulse" />
      </button>

      {/* Secret Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4">
          <div className="relative w-full max-w-lg bg-[#141418] border border-[#D4AF37] rounded-3xl p-8 shadow-2xl gold-glow-lg text-center">
            {/* Close button */}
            <button
              onClick={toggleModal}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-[#D4AF37] hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 mx-auto mb-4 flex items-center justify-center text-[#F7E7CE]">
              <Sparkles className="w-6 h-6" />
            </div>

            <h3 className="font-serif text-2xl text-[#F7E7CE] font-light mb-1">
              {secretData.title}
            </h3>
            <p className="font-sans text-xs uppercase tracking-widest text-[#D4AF37] mb-6">
              {secretData.subtitle}
            </p>

            {/* Photo frame */}
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#D4AF37]/30 mb-6 bg-[#090909]">
              <img
                src={secretData.funnyImage}
                alt="Secret Childhood Photo"
                className="w-full h-full object-cover"
              />
            </div>

            <p className="font-serif italic text-base text-[#E5E5E5] leading-relaxed">
              "{secretData.note}"
            </p>
          </div>
        </div>
      )}
    </>
  );
}
