import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#footer' },
  ];

  const handleMobileClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out px-6 py-4 md:px-12 flex justify-between items-center
        ${scrolled 
          ? 'bg-void/80 backdrop-blur-[20px] border-b border-gold/15 py-3' 
          : 'bg-transparent py-6'}`}
      >
        {/* Logo */}
        <div className="flex flex-col relative z-50 group cursor-pointer">
          <a href="#" className="font-playfair text-xl md:text-2xl text-cream tracking-wide group-hover:text-gold transition-colors duration-300">
            Countryside <span className="italic text-gold group-hover:text-cream transition-colors duration-300">Meadows</span>
          </a>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-dm uppercase text-xs tracking-[0.18em] text-cream/90 hover:text-gold transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <a href="#reservations" className="bg-gold hover:bg-gold-glow text-void font-dm text-xs uppercase tracking-[0.2em] px-6 py-3 transition-all transform hover:-translate-y-1 rounded-sm">
            Reserve a Table
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden z-50 text-cream focus:outline-none"
          aria-label="Toggle Menu"
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span className={`w-full h-[2px] bg-gold transform transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[9px]' : ''}`}></span>
            <span className={`w-full h-[2px] bg-gold transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-full h-[2px] bg-gold transform transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[9px]' : ''}`}></span>
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-void/95 backdrop-blur-xl flex flex-col justify-center items-center transition-all duration-500 md:hidden ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="flex flex-col space-y-8 text-center">
          {navLinks.map((link, i) => (
            <a 
              key={link.name}
              href={link.href}
              onClick={handleMobileClick}
              className={`font-playfair italic text-3xl text-cream hover:text-gold transition-all duration-500 transform ${mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {link.name}
            </a>
          ))}
          <div 
             className={`pt-8 transition-all duration-500 transform ${mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
             style={{ transitionDelay: '600ms' }}
          >
             <a href="#reservations" onClick={handleMobileClick} className="bg-gold text-void font-dm uppercase tracking-widest px-8 py-3 text-sm">
               Reserve Table
             </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;