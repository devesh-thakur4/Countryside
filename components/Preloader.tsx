import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Simulate loading
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 5) + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        setIsExiting(true);
        setTimeout(onComplete, 600); // Wait for slide up transition
      }, 500);
    }
  }, [progress, onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-[10000] bg-forest flex flex-col items-center justify-center transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${isExiting ? '-translate-y-full' : 'translate-y-0'}`}
    >
      <div className="relative flex flex-col items-center">
        {/* Logo Mark */}
        <div className="font-playfair italic text-6xl text-cream mb-6 animate-fade-in opacity-0" style={{ animation: 'fadeIn 0.5s forwards' }}>
          CM
        </div>

        {/* Separator Line */}
        <div className="h-[1px] bg-gold mb-6 transition-all duration-700 ease-out" style={{ width: `${Math.min(progress * 1.5, 120)}px` }} />

        {/* Text */}
        <div className="font-playfair text-xl text-gold-glow mb-2 opacity-0 animate-fade-in" style={{ animation: 'fadeIn 0.5s 0.3s forwards' }}>
          Countryside Meadows
        </div>

        {/* Counter */}
        <div className="font-fell text-sm text-fog mt-4 tracking-widest">
          {progress}%
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Preloader;