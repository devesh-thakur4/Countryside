import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-parchment relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left: Visual Composition */}
        <div className="relative h-[520px] w-full reveal">
          {/* Frame 1 */}
          <div className="absolute top-0 left-0 w-[85%] h-[85%] bg-gradient-to-br from-canopy to-meadow rounded-[4px_4px_60px_4px] shadow-2xl overflow-hidden group">
             {/* Decorative SVG inside */}
             <div className="absolute inset-0 opacity-20 text-fern mix-blend-overlay scale-150 group-hover:scale-125 transition-transform duration-[2s]">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <path fill="currentColor" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,79.6,-46.3C87.4,-33.4,90.1,-17.7,89.3,-2.3C88.5,13.2,84.1,28.3,75.4,41.2C66.7,54.1,53.7,64.8,39.6,71.7C25.5,78.6,10.3,81.7,-3.6,88C-17.5,94.3,-30.1,103.8,-42.2,100.2C-54.3,96.6,-66,80,-73.8,63.9C-81.6,47.8,-85.6,32.2,-85.4,16.8C-85.2,1.4,-80.8,-13.8,-73.7,-27.4C-66.6,-41,-56.8,-53,-44.6,-61.2C-32.4,-69.4,-17.8,-73.8,-1.9,-70.5C14,-67.2,28,-56.2,30.5,-83.6L44.7,-76.4Z" transform="translate(100 100)" />
                </svg>
             </div>
             <div className="absolute inset-0 bg-grain opacity-20"></div>
          </div>

          {/* Frame 2 */}
          <div className="absolute bottom-0 right-0 w-[55%] h-[45%] bg-gradient-to-br from-gold to-amber rounded-[60px_4px_4px_4px] shadow-lux z-10 flex items-center justify-center overflow-hidden">
             <span className="font-playfair text-void/20 text-6xl italic -rotate-12 select-none">Nature</span>
          </div>

          {/* Badge */}
          <div className="absolute top-[10%] right-[5%] w-24 h-24 bg-void border border-gold rounded-full flex items-center justify-center z-20 animate-[spin_20s_linear_infinite]">
            <svg viewBox="0 0 100 100" className="w-full h-full p-2">
              <path id="curve" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
              <text className="text-[11px] font-fell fill-gold uppercase tracking-[0.2em]">
                <textPath href="#curve">
                   Est • 2020 • Bhopal • Est • 2020 • Bhopal •
                </textPath>
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Text */}
        <div className="space-y-8 reveal">
           <span className="font-fell text-gold text-xs tracking-[0.3em] uppercase block">
             ✦ Our Story
           </span>
           <h2 className="font-playfair text-5xl md:text-6xl text-ink leading-tight">
             Bhopal's Most<br/><span className="italic">Beloved Escape</span>
           </h2>
           
           <div className="space-y-6 font-dm font-light text-ink/70 leading-relaxed text-sm md:text-base max-w-lg">
             <p>
               Nestled against the backdrop of Kerwa Dam, Countryside Meadows isn't just a restaurant—it's a retreat. We built this space on a simple philosophy: that food tastes better when the soul is at peace.
             </p>
             <p>
               As a 100% pure vegetarian kitchen, we celebrate the richness of the earth. From family gatherings under the stars to romantic evenings by the pool, every corner is designed to foster connection.
             </p>
           </div>

           <div className="flex items-center space-x-2">
             <span className="w-3 h-3 bg-meadow rounded-full animate-pulse"></span>
             <span className="font-dm text-xs uppercase tracking-widest text-meadow font-medium border border-meadow/20 px-3 py-1 rounded-full">100% Pure Vegetarian</span>
           </div>

           {/* Features Grid */}
           <div className="grid grid-cols-2 gap-4 pt-4">
             {['Alfresco Dining', 'Live Music', 'Private Dining', 'Rooftop Views'].map((feature) => (
               <div key={feature} className="flex items-center space-x-3 p-3 border border-transparent hover:border-gold/30 rounded transition-all hover:-translate-y-1 cursor-default group">
                 <span className="text-xl group-hover:scale-110 transition-transform">🌿</span>
                 <span className="font-dm text-sm text-ink group-hover:text-gold transition-colors">{feature}</span>
               </div>
             ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default About;