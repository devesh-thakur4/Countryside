import React, { useEffect, useRef, useState } from 'react';

const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Parallax Effect
  useEffect(() => {
    const handleScroll = () => {
      if (textRef.current) {
        textRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Firefly Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      pulseSpeed: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.vx = (Math.random() - 0.5) * 0.5; // slow drift X
        this.vy = -Math.random() * 0.5 - 0.2; // slow drift up
        this.size = Math.random() * 2 + 1;
        this.alpha = Math.random();
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha += this.pulseSpeed;

        if (this.alpha > 1 || this.alpha < 0.2) {
          this.pulseSpeed = -this.pulseSpeed;
        }

        // Reset if out of bounds
        if (this.y < -10) {
          this.y = canvas!.height + 10;
          this.x = Math.random() * canvas!.width;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fillStyle = `rgba(212, 148, 58, ${this.alpha * 0.6})`;
        c.fill();
      }
    }

    const init = () => {
      resize();
      const count = window.innerWidth < 768 ? 30 : 60;
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw(ctx);
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="hero" className="relative h-[100svh] w-full overflow-hidden bg-forest bg-grain">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_100%,#1c3d28_0%,#0f2318_50%,#080f0a_100%)] opacity-90"></div>

      {/* Canvas Fireflies */}
      <canvas ref={canvasRef} className="absolute inset-0 z-10 pointer-events-none" />

      {/* Decorative SVG Frame Top Left */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-[0.12] text-fern z-0">
        <svg viewBox="0 0 100 100" fill="currentColor">
           <path d="M0 0 C 40 10, 60 40, 50 100 C 40 60, 10 40, 0 0 Z" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4" ref={textRef}>
        <div className="animate-fade-up opacity-0" style={{ animationDelay: '0ms', animationFillMode: 'forwards' }}>
          <span className="font-fell text-gold text-xs tracking-[0.3em] uppercase block mb-4">
            ✦ Pure Vegetarian · Bhopal ✦
          </span>
        </div>

        <h1 className="text-cream max-w-5xl leading-[0.95]">
          <span className="block font-playfair font-light text-[clamp(3.5rem,8vw,8rem)] animate-slide-left opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
            Where Nature
          </span>
          <span className="block font-playfair italic text-gold text-[clamp(3.5rem,8vw,8rem)] animate-slide-right opacity-0" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
            Sets the Table
          </span>
        </h1>

        <div className="mt-8 animate-fade-up opacity-0" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
          <p className="font-dm text-fog font-light text-sm md:text-base tracking-wide mb-10">
            Rooftop · Live Music · Poolside<br/>
            <span className="text-xs opacity-70">Kerwa Dam Road, Bhopal</span>
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
            <a href="#reservations" className="bg-gold text-void font-dm text-xs uppercase tracking-[0.2em] px-8 py-4 min-w-[180px] hover:bg-gold-glow transition-all transform hover:scale-105">
              Reserve Table
            </a>
            <a href="#menu" className="border border-gold/30 text-cream font-dm text-xs uppercase tracking-[0.2em] px-8 py-4 min-w-[180px] hover:border-gold hover:bg-gold/10 transition-all transform hover:scale-105">
              View Menu
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Prompt */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
         <span className="font-dm text-[10px] text-gold tracking-widest mb-2 opacity-80">Scroll to Discover</span>
         <div className="w-[1px] h-16 bg-gradient-to-b from-gold to-transparent animate-pulse"></div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 w-full bg-void/40 backdrop-blur-sm border-t border-cream/5 py-4 hidden md:flex justify-center gap-12 z-20 animate-fade-up opacity-0" style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}>
        <div className="font-playfair italic text-cream">★ 4.4 Rating</div>
        <div className="w-[1px] h-6 bg-gold/30"></div>
        <div className="font-playfair italic text-cream">4,000+ Reviews</div>
        <div className="w-[1px] h-6 bg-gold/30"></div>
        <div className="font-playfair italic text-cream">₹1,200 for Two</div>
        <div className="w-[1px] h-6 bg-gold/30"></div>
        <div className="font-playfair italic text-cream">100% Pure Veg</div>
      </div>

      <style>{`
        @keyframes fadeUp { to { opacity: 1; transform: translateY(0); } from { opacity: 0; transform: translateY(20px); } }
        @keyframes slideLeft { to { opacity: 1; transform: translateX(0); } from { opacity: 0; transform: translateX(-40px); } }
        @keyframes slideRight { to { opacity: 1; transform: translateX(0); } from { opacity: 0; transform: translateX(40px); } }
        .animate-fade-up { animation: fadeUp 0.8s ease-out; }
        .animate-slide-left { animation: slideLeft 0.8s ease-out; }
        .animate-slide-right { animation: slideRight 0.8s ease-out; }
      `}</style>
    </section>
  );
};

export default Hero;