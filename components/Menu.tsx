import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuCategory } from '../types';

const Menu: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MenuCategory>(MenuCategory.NORTH_INDIAN);
  const categories = Object.values(MenuCategory);

  const activeItems = MENU_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-24 bg-forest relative bg-grain">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4 reveal">
          <span className="font-fell text-gold text-xs tracking-[0.3em] uppercase">✦ The Kitchen</span>
          <h2 className="font-playfair text-5xl text-cream">A World of <span className="italic text-gold">Flavours</span></h2>
          <p className="font-dm text-fog font-light max-w-lg mx-auto text-sm leading-7">
            Crafted with passion, served with grace. Our culinary team brings you the finest pure vegetarian delicacies from across the globe.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full font-dm text-xs uppercase tracking-widest transition-all duration-300 border border-transparent
              ${activeTab === cat 
                ? 'bg-gold text-void' 
                : 'bg-transparent text-fog border-fern/30 hover:border-gold hover:text-gold'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[400px]">
          {activeItems.map((item, index) => (
            <div 
              key={item.name} 
              className="bg-cream/5 border border-gold/10 p-6 rounded hover:bg-gold/5 hover:border-gold/40 transition-all duration-300 group hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
            >
              <div className="flex justify-between items-baseline mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 border border-green-500 flex items-center justify-center p-[2px]">
                    <div className="w-full h-full bg-green-500 rounded-full"></div>
                  </div>
                  <h3 className="font-dm text-cream text-lg group-hover:text-gold-glow transition-colors">{item.name}</h3>
                </div>
                <div className="flex-grow mx-4 border-b border-dotted border-white/20 relative top-[-4px]"></div>
                <span className="font-playfair italic text-gold font-bold text-xl">₹{item.price}</span>
              </div>
              <p className="font-dm text-fog text-sm italic font-light pl-6">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 border-t border-b border-gold/20 bg-gold/5 py-8 text-center reveal">
          <p className="font-dm text-cream text-sm mb-4">Customisations & catering available — Call +91 62643 93007</p>
          <button className="border border-gold text-gold px-6 py-2 font-dm text-xs uppercase tracking-widest hover:bg-gold hover:text-void transition-colors">
            Download Full Menu PDF →
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.4s ease-out; }
      `}</style>
    </section>
  );
};

export default Menu;