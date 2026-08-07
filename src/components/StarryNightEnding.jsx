import React, { useEffect, useRef } from 'react';
import { RotateCcw, Heart } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function StarryNightEnding({ sisterName, onReplay }) {
  const canvasRef = useRef(null);

  useEffect(() => {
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

    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.8 + 0.3,
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.15 + 0.05
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        star.y -= star.speed;
        if (star.y < 0) star.y = canvas.height;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 231, 206, ${star.alpha})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#D4AF37';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#050507] px-6 py-20 text-center overflow-hidden">
      {/* Moving Canvas Starfield */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Soft Nebula Ambient Lighting */}
      <div className="absolute inset-0 bg-radial-gradient from-[#D4AF37]/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        {/* Heart Icon Emblem */}
        <div className="w-16 h-16 rounded-full border border-[#D4AF37]/40 bg-[#101014]/80 backdrop-blur-md flex items-center justify-center mb-10 gold-glow-md">
          <Heart className="w-7 h-7 text-[#D4AF37] fill-current animate-pulse" />
        </div>

        {/* Main Ending Quote */}
        <blockquote className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-white leading-relaxed italic mb-12">
          "No matter where life takes you,
          <br />
          you will always be my little sister."
        </blockquote>

        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-12" />

        {/* Closing Greeting */}
        <div className="space-y-2 mb-16">
          <h3 className="font-serif text-2xl sm:text-3xl text-gold-gradient font-normal">
            Happy 18th Birthday ❤️
          </h3>
          <p className="font-sans text-xs uppercase tracking-[4px] text-[#CFCFCF]/80">
            With Love,
          </p>
          <p className="font-script text-3xl text-[#F7E7CE]">
            Your Brother
          </p>
        </div>

        {/* Replay Button */}
        <button
          onClick={() => {
            playSound('chime');
            if (onReplay) onReplay();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onMouseEnter={() => playSound('hover')}
          className="btn-luxury group"
        >
          <RotateCcw className="w-4 h-4 text-[#D4AF37] group-hover:-rotate-180 transition-transform duration-700" />
          <span>Replay Experience</span>
        </button>
      </div>
    </section>
  );
}
