import React, { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import InfoGrid from './components/InfoGrid';
import Reservation from './components/Reservation';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  // Setup Intersection Observer for reveal animations
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [loading]);

  return (
    <>
      <CustomCursor />
      
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <main className="relative w-full overflow-hidden">
          <Navigation />
          <Hero />
          <About />
          <Menu />
          <Experience />
          <Gallery />
          <Reviews />
          <InfoGrid />
          <Reservation />
          {/* Map Section */}
          <section className="h-[480px] w-full flex flex-col md:flex-row">
            <div className="md:w-5/12 bg-void p-12 flex flex-col justify-center">
              <h3 className="font-playfair text-3xl text-cream mb-6">A Scenic <span className="italic text-gold">Drive</span></h3>
              <p className="font-dm text-fog leading-relaxed mb-8">
                Head towards Kerwa Dam on the Kolar Road, turn at the National Law Institute University, and follow the whisper of live music...
              </p>
              <a 
                href="https://www.google.com/maps?cid=9556728813220659415" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gold text-xs uppercase tracking-[0.2em] hover:text-cream transition-colors"
              >
                Get Directions →
              </a>
            </div>
            <div className="md:w-7/12 bg-forest relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.497554555845!2d77.36558931538356!3d23.19944801591854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c43337b5e19bd%3A0x84a56c0734f41417!2sCountryside%20Meadows!5e0!3m2!1sen!2sin!4v1675240000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(0.4) contrast(1.2)' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
              ></iframe>
            </div>
          </section>
          <Footer />
        </main>
      )}

      {/* Global styles for reveal animation */}
      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease-out, transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .reveal.in-view {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </>
  );
};

export default App;