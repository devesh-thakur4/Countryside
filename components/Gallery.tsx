import React from 'react';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-forest bg-grain relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-4 h-[600px]">
          
          {/* Item A (Tall) */}
          <div className="row-span-2 relative group overflow-hidden rounded reveal bg-gradient-to-br from-forest via-meadow to-canopy">
             <div className="absolute inset-0 bg-grain opacity-20"></div>
             <span className="absolute inset-0 flex items-center justify-center text-8xl opacity-10 group-hover:scale-110 transition-transform duration-700 select-none">🌿</span>
             <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-void/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
               <span className="font-playfair italic text-cream text-xl">Alfresco Vibes</span>
             </div>
          </div>

          {/* Item B */}
          <div className="relative group overflow-hidden rounded reveal bg-gradient-to-br from-gold to-amber">
             <div className="absolute inset-0 bg-grain opacity-20"></div>
             <span className="absolute inset-0 flex items-center justify-center text-6xl opacity-10 group-hover:scale-110 transition-transform duration-700 select-none">🍃</span>
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-void/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
               <span className="font-playfair italic text-cream text-lg">Golden Hours</span>
             </div>
          </div>

          {/* Item C */}
          <div className="relative group overflow-hidden rounded reveal bg-gradient-to-br from-canopy to-fern">
             <div className="absolute inset-0 bg-grain opacity-20"></div>
             <span className="absolute inset-0 flex items-center justify-center text-6xl opacity-10 group-hover:scale-110 transition-transform duration-700 select-none">🌾</span>
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-void/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
               <span className="font-playfair italic text-cream text-lg">Pure Ingredients</span>
             </div>
          </div>

          {/* Item D */}
          <div className="relative group overflow-hidden rounded reveal bg-gradient-to-br from-fern to-meadow">
             <div className="absolute inset-0 bg-grain opacity-20"></div>
             <span className="absolute inset-0 flex items-center justify-center text-6xl opacity-10 group-hover:scale-110 transition-transform duration-700 select-none">🌅</span>
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-void/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
               <span className="font-playfair italic text-cream text-lg">Rooftop View</span>
             </div>
          </div>

          {/* Item E */}
          <div className="relative group overflow-hidden rounded reveal bg-gradient-to-br from-[#6b4a1f] to-gold">
             <div className="absolute inset-0 bg-grain opacity-20"></div>
             <span className="absolute inset-0 flex items-center justify-center text-6xl opacity-10 group-hover:scale-110 transition-transform duration-700 select-none">✨</span>
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-void/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
               <span className="font-playfair italic text-cream text-lg">Magical Nights</span>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Gallery;