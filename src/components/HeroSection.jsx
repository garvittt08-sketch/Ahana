import React, { useEffect, useRef } from 'react';
import { Sparkles, ChevronDown } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function HeroSection({ config, onStartJourney }) {
  const canvasRef = useRef(null);

  // Canvas golden particle ambient background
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

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2.5 + 0.5,
      speedY: -(Math.random() * 0.4 + 0.1),
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.7 + 0.2
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Radial spotlight in center
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height * 0.4,
        50,
        canvas.width / 2,
        canvas.height * 0.4,
        canvas.width * 0.6
      );
      gradient.addColorStop(0, 'rgba(212, 175, 55, 0.12)');
      gradient.addColorStop(0.5, 'rgba(247, 231, 206, 0.03)');
      gradient.addColorStop(1, 'rgba(9, 9, 9, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw floating golden particles
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y < 0) p.y = canvas.height;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 231, 206, ${p.opacity})`;
        ctx.shadowBlur = 8;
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

  const handleBegin = () => {
    playSound('chime');
    if (onStartJourney) onStartJourney();
    const nextSection = document.getElementById('journey-timeline');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-20 pb-16 px-6 bg-[#090909]">
      {/* Background Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Decorative Golden Ambient Aura */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl w-full mx-auto text-center flex flex-col items-center">
        {/* Luxury Tag Header */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#121214]/60 backdrop-blur-md mb-8">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="text-xs uppercase tracking-[4px] text-[#F7E7CE] font-sans font-medium">
            18 Years, One Beautiful Journey
          </span>
        </div>

        {/* Central Portrait Frame with Explicit Responsive Bounds */}
        <div className="relative mb-8 group flex items-center justify-center">
          <div className="w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full p-1 bg-gradient-to-tr from-[#D4AF37] via-[#F7E7CE] to-[#AA771C] shadow-2xl gold-glow-lg transition-transform duration-700 group-hover:scale-105 overflow-hidden">
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#090909] bg-[#121212]">
              <img
                src={config.heroImage}
                alt={config.sisterName}
                className="w-full h-full object-cover grayscale-[15%] contrast-105 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
          {/* Subtle Rotating Accent Ring */}
          <div className="absolute -inset-3 rounded-full border border-[#D4AF37]/20 pointer-events-none animate-spin-slow" />
        </div>

        {/* Hero Title */}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-7xl font-light text-white tracking-tight mb-4 leading-tight">
          Happy 18th Birthday,{' '}
          <span className="text-gold-gradient font-normal italic block sm:inline">
            {config.sisterName}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="font-sans text-sm sm:text-base md:text-xl text-[#CFCFCF]/80 max-w-2xl font-light leading-relaxed mb-10 px-4">
          "{config.heroSubtitle}"
        </p>

        {/* Luxury CTA Button */}
        <button
          onClick={handleBegin}
          onMouseEnter={() => playSound('hover')}
          className="btn-luxury group"
        >
          <span>Begin the Journey</span>
          <ChevronDown className="w-4 h-4 text-[#D4AF37] group-hover:translate-y-1 transition-transform" />
        </button>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] mb-2">Scroll</span>
        <div className="w-4 h-7 rounded-full border border-[#D4AF37]/40 flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-[#D4AF37] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
