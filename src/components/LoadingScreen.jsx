import React, { useEffect, useRef, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    // Guaranteed progress completion
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setFadeOut(true);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 600);
          return 100;
        }
        return prev + 5;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // Particle canvas effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 1,
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.5 + 0.2,
      alpha: Math.random() * 0.6 + 0.2
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      particles.forEach((p) => {
        p.angle += 0.005 * p.speed;
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#D4AF37';
        ctx.fill();
      });

      // Rotating subtle ring around center
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(Date.now() * 0.0005);
      ctx.beginPath();
      ctx.arc(0, 0, 140, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.15)';
      ctx.lineWidth = 1;
      ctx.setLineDash([8, 12]);
      ctx.stroke();
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      onClick={() => {
        setFadeOut(true);
        if (onComplete) onComplete();
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090909] transition-opacity duration-700 cursor-pointer ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      <div className="relative z-10 text-center max-w-lg px-6 flex flex-col items-center">
        {/* Luxury Gold Monogram Emblem */}
        <div className="w-20 h-20 rounded-full border border-[#D4AF37]/30 flex items-center justify-center mb-8 relative gold-glow-sm bg-[#121212]/80 backdrop-blur-md">
          <span className="font-serif text-3xl font-light text-gold-gradient">18</span>
          <div className="absolute inset-0 rounded-full border border-[#F7E7CE]/40 animate-ping opacity-20" />
        </div>

        <h2 className="font-serif text-2xl md:text-3xl font-light text-[#F7E7CE] tracking-wider mb-3 uppercase">
          Ahana
        </h2>
        <p className="font-sans text-xs md:text-sm tracking-[4px] uppercase text-[#CFCFCF]/70 mb-10">
          Preparing 18 Years of Beautiful Memories...
        </p>

        {/* Progress Bar Container */}
        <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden relative mb-4">
          <div
            className="h-full bg-gradient-to-r from-[#AA771C] via-[#D4AF37] to-[#F7E7CE] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="font-sans text-xs text-[#D4AF37]/80 tracking-widest font-mono">
          {progress}%
        </div>
      </div>
    </div>
  );
}
