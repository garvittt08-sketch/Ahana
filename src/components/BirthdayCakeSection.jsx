import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Heart, Gift, Flame } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function BirthdayCakeSection({ sisterName }) {
  const [wished, setWished] = useState(false);
  const [flash, setFlash] = useState(false);
  const canvasRef = useRef(null);

  // Fireworks & Confetti Canvas Engine
  useEffect(() => {
    if (!wished) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Particle fireworks particles
    let particles = [];
    const colors = ['#D4AF37', '#F7E7CE', '#FFFFFF', '#FFD700', '#AA771C'];

    const createFirework = (x, y) => {
      const count = 80;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = Math.random() * 6 + 2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: Math.random() * 3 + 1.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: Math.random() * 0.02 + 0.015,
          gravity: 0.08
        });
      }
    };

    // Initial burst
    createFirework(canvas.width / 2, canvas.height / 3);
    createFirework(canvas.width / 4, canvas.height / 2);
    createFirework((canvas.width * 3) / 4, canvas.height / 2);

    const interval = setInterval(() => {
      createFirework(
        Math.random() * canvas.width,
        (Math.random() * canvas.height) / 2
      );
    }, 800);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        p.vx *= 0.98;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(idx, 1);
          return;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(p.alpha, 0);
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [wished]);

  const handleMakeWish = () => {
    playSound('wish');
    setFlash(true);
    setWished(true);

    setTimeout(() => {
      setFlash(false);
    }, 400);
  };

  return (
    <section className="relative py-28 px-6 max-w-5xl mx-auto text-center overflow-hidden">
      {/* Fireworks Canvas */}
      {wished && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 z-40 pointer-events-none"
        />
      )}

      {/* Camera Flash Overlay */}
      {flash && (
        <div className="fixed inset-0 z-50 bg-white opacity-80 pointer-events-none transition-opacity duration-300" />
      )}

      <div className="relative z-10">
        <span className="section-tag">Chapter VIII — Celebration</span>
        <h2 className="section-heading">Make a Wish</h2>
        <p className="font-sans text-sm md:text-base text-[#CFCFCF]/70 max-w-xl mx-auto mb-14">
          Blow out the golden candle, make your secret wish, and ignite the grand fireworks.
        </p>

        {/* Luxury 3D Birthday Cake Container */}
        <div className="relative w-64 sm:w-80 h-72 mx-auto mb-12 flex flex-col items-center justify-end">
          {/* Flame & Candle */}
          <div className="relative mb-2 z-20 flex flex-col items-center">
            {/* Candle Flame */}
            <div className="relative">
              <div
                className={`w-4 h-7 rounded-full bg-gradient-to-t from-red-500 via-amber-400 to-yellow-100 shadow-2xl transition-all duration-500 ${
                  wished ? 'scale-125 gold-glow-lg animate-pulse' : 'animate-bounce'
                }`}
                style={{
                  boxShadow: '0 0 25px rgba(255, 215, 0, 0.9)'
                }}
              />
              <div className="absolute -inset-2 bg-yellow-400/30 rounded-full blur-md animate-ping" />
            </div>

            {/* Candle Stick */}
            <div className="w-3 h-12 bg-gradient-to-b from-[#F7E7CE] via-[#D4AF37] to-[#AA771C] rounded-sm shadow-md border border-white/20" />
          </div>

          {/* Cake Tier 3 (Top) */}
          <div className="w-36 h-14 bg-gradient-to-r from-[#1c1a14] via-[#332b17] to-[#1c1a14] border border-[#D4AF37]/50 rounded-t-2xl shadow-2xl relative flex items-center justify-center">
            <div className="absolute inset-x-2 bottom-2 h-[2px] bg-[#D4AF37]/60" />
            <span className="font-serif italic text-xs text-[#F7E7CE]">18th</span>
          </div>

          {/* Cake Tier 2 (Middle) */}
          <div className="w-48 h-16 bg-gradient-to-r from-[#242119] via-[#42371d] to-[#242119] border border-[#D4AF37]/60 rounded-t-2xl shadow-2xl relative flex items-center justify-center">
            <div className="absolute inset-x-4 bottom-3 h-[2px] bg-[#D4AF37]/70" />
            <span className="font-serif text-sm tracking-widest text-[#D4AF37] uppercase font-light">
              {sisterName}
            </span>
          </div>

          {/* Cake Tier 1 (Base) */}
          <div className="w-64 sm:w-72 h-20 bg-gradient-to-r from-[#181611] via-[#2d2514] to-[#181611] border border-[#D4AF37] rounded-t-3xl shadow-2xl relative flex items-center justify-center">
            <div className="absolute inset-x-6 bottom-4 h-[2px] bg-[#F7E7CE]" />
            <span className="font-sans text-[10px] tracking-[6px] text-[#F7E7CE]/80 uppercase">
              Pure Elegance
            </span>
          </div>

          {/* Luxury Gold Stand Plate */}
          <div className="w-80 sm:w-96 h-4 bg-gradient-to-r from-[#AA771C] via-[#F7E7CE] to-[#AA771C] rounded-full shadow-2xl gold-glow-lg border border-white/40" />
        </div>

        {/* Make a Wish Button */}
        <button
          onClick={handleMakeWish}
          onMouseEnter={() => playSound('hover')}
          className="btn-luxury btn-luxury-solid group scale-110"
        >
          <Flame className="w-5 h-5 fill-current text-amber-600 group-hover:scale-125 transition-transform" />
          <span>Make A Wish</span>
        </button>

        {wished && (
          <div className="mt-8 animate-fadeIn">
            <p className="font-serif text-2xl text-gold-gradient font-light mb-2">
              ✨ Your wish has been sent to the stars! ✨
            </p>
            <p className="font-sans text-xs uppercase tracking-widest text-[#CFCFCF]">
              May your 18th year be filled with golden magic.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
