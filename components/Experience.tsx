import React from 'react';

const Experience: React.FC = () => {
  const cards = [
    { title: 'Alfresco Meadow Dining', icon: '🌿', desc: "Dine surrounded by lush greenery and an open sky.", size: 'col-span-1 md:col-span-2' },
    { title: 'Live Music', icon: '🎸', desc: "Soulful performances every weekend evening.", size: 'col-span-1' },
    { title: 'Poolside Lounge', icon: '🏊', desc: "Unwind by our serene pool at sunset.", size: 'col-span-1' },
    { title: 'Celebrations', icon: '🎂', desc: "Spaces made for your precious moments.", size: 'col-span-1' },
    { title: 'Rooftop Panorama', icon: '🌅', desc: "Ascend to our rooftop terrace for a breathtaking view of Kerwa Dam.", size: 'col-span-1 md:col-span-2' },
    { title: 'All-Day Brunch', icon: '☕', desc: "Open from 11:30 AM to midnight.", size: 'col-span-1' },
  ];

  return (
    <section id="experience" className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center reveal">
           <span className="font-fell text-gold text-xs tracking-[0.3em] uppercase">✦ Experience</span>
           <h2 className="font-playfair text-5xl text-ink mt-4">More Than a <span className="italic">Meal</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
           {cards.map((card, idx) => (
             <div 
                key={idx} 
                className={`${card.size} bg-paper p-8 rounded border border-ink/5 relative overflow-hidden group hover:shadow-lux transition-all duration-500 hover:-translate-y-2 reveal`}
                style={{ transitionDelay: `${idx * 100}ms` }}
             >
                {/* Corner Decoration */}
                <svg className="absolute top-4 right-4 w-6 h-6 text-gold opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                   <path d="M 0 12 A 12 12 0 0 1 12 0" />
                </svg>

                <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-300">{card.icon}</div>
                <h4 className="font-playfair text-2xl text-ink mb-3">{card.title}</h4>
                <p className="font-dm font-light text-ink/70 text-sm leading-relaxed">{card.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;