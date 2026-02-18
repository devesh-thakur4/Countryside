import React from 'react';
import { REVIEWS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section className="py-24 bg-parchment px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        
        {/* Left: Stats */}
        <div className="w-full md:w-5/12 reveal">
          <span className="font-fell text-gold text-xs tracking-[0.3em] uppercase">✦ What Our Guests Say</span>
          <h2 className="font-playfair text-5xl text-ink mt-4 mb-8">Stories of <span className="italic">Joy</span></h2>
          
          <div className="flex items-end gap-4 mb-2">
            <span className="font-playfair font-medium text-8xl text-forest italic leading-[0.8]">4.4</span>
            <div className="mb-3">
              <div className="text-gold text-lg tracking-widest">★★★★½</div>
              <div className="font-dm text-xs text-ink/60 mt-1">Based on 4,000+ Google reviews</div>
            </div>
          </div>

          <div className="space-y-3 mt-8">
            {[72, 18, 7, 2, 1].map((pct, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="font-dm text-xs w-6">{5-i}★</span>
                <div className="h-2 w-full bg-paper rounded-full overflow-hidden">
                  <div className="h-full bg-gold rounded-full" style={{ width: `${pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Cards */}
        <div className="w-full md:w-7/12 flex flex-col gap-6 reveal">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-cream p-8 md:p-10 rounded border border-ink/5 relative hover:shadow-lux hover:-translate-y-1 transition-all duration-300 group">
              <span className="absolute top-4 left-6 font-playfair text-8xl text-gold/10 leading-none">“</span>
              <div className="relative z-10">
                <div className="text-gold text-sm tracking-widest mb-4">{'★'.repeat(review.rating)}</div>
                <p className="font-dm font-light italic text-ink/80 leading-relaxed mb-6">
                  {review.text}
                </p>
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-canopy text-cream flex items-center justify-center font-dm font-medium text-sm">
                       {review.author.charAt(0)}
                     </div>
                     <span className="font-dm font-medium text-ink text-sm">{review.author}</span>
                   </div>
                   <span className="border border-gold/50 text-gold-glow px-2 py-1 rounded-full text-[10px] uppercase tracking-wider">
                     {review.source}
                   </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;