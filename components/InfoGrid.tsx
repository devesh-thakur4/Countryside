import React from 'react';

const InfoGrid: React.FC = () => {
  return (
    <section className="bg-forest border-t border-b border-cream/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        
        {/* Item 1 */}
        <div className="p-10 border-r border-cream/5 border-b md:border-b-0">
          <div className="text-3xl mb-4">🕐</div>
          <h4 className="font-fell text-gold text-xs tracking-[0.2em] mb-4">OPENING HOURS</h4>
          <p className="font-dm text-cream/80 text-sm leading-6">
            Monday – Sunday<br/>
            11:30 AM — 12:00 Midnight
          </p>
          <div className="mt-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-xs text-green-400 font-dm uppercase tracking-wider">Open Now</span>
          </div>
        </div>

        {/* Item 2 */}
        <div className="p-10 border-r border-cream/5 border-b md:border-b-0">
          <div className="text-3xl mb-4">📍</div>
          <h4 className="font-fell text-gold text-xs tracking-[0.2em] mb-4">FIND US</h4>
          <p className="font-dm text-cream/80 text-sm leading-6 mb-4">
            Kerwa Dam Road<br/>
            Near Sakshi Dhaba<br/>
            Bhopal, MP 462044
          </p>
          <a href="#" className="text-gold text-xs font-dm uppercase tracking-wider hover:underline">Get Directions →</a>
        </div>

        {/* Item 3 */}
        <div className="p-10 border-r border-cream/5 border-b md:border-b-0">
          <div className="text-3xl mb-4">📞</div>
          <h4 className="font-fell text-gold text-xs tracking-[0.2em] mb-4">GET IN TOUCH</h4>
          <p className="font-dm text-cream/80 text-sm leading-6 mb-4">
            <a href="tel:+916264393007" className="hover:text-gold transition-colors">+91 62643 93007</a>
          </p>
          <p className="font-dm text-fog text-xs italic">Reservations recommended for weekends.</p>
        </div>

        {/* Item 4 */}
        <div className="p-10">
          <div className="text-3xl mb-4">✨</div>
          <h4 className="font-fell text-gold text-xs tracking-[0.2em] mb-4">AMENITIES</h4>
          <div className="grid grid-cols-2 gap-y-2 gap-x-4">
            {['Free Parking', 'Wheelchair', 'Free Wi-Fi', 'Bar Onsite'].map(item => (
              <span key={item} className="font-dm text-xs text-cream/60 flex items-center gap-2">
                <span className="text-gold">•</span> {item}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default InfoGrid;