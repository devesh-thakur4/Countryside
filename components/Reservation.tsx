import React from 'react';

const Reservation: React.FC = () => {
  return (
    <section id="reservations" className="py-24 bg-parchment px-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">
        
        {/* Left: Text */}
        <div className="lg:w-5/12 reveal">
          <span className="font-fell text-gold text-xs tracking-[0.3em] uppercase">✦ Reservations</span>
          <h2 className="font-playfair text-5xl text-ink mt-4 mb-6">Claim Your<br/><span className="italic">Perfect Table</span></h2>
          <p className="font-dm text-ink/70 leading-relaxed mb-8">
            Reservations are warmly recommended — especially for weekend evenings and rooftop dining. Reserve ahead and we'll have everything ready.
          </p>
          
          <ul className="space-y-4 font-dm text-sm text-ink/80 border-l-2 border-gold/30 pl-6 mb-8">
            <li>Welcome mocktail for reserved tables</li>
            <li>Custom setups for birthdays & anniversaries</li>
            <li>Private dining rooms for groups (10+)</li>
          </ul>

          <div className="font-dm text-ink font-medium">Prefer to call? <a href="tel:6264393007" className="text-gold hover:underline">→ +91 62643 93007</a></div>
        </div>

        {/* Right: Form */}
        <div className="lg:w-7/12 reveal">
          <div className="bg-cream p-8 md:p-12 rounded shadow-lux border-t-4 border-gold">
             <h3 className="font-playfair italic text-2xl text-forest mb-8">Make a Reservation</h3>
             <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <input type="text" id="fname" className="peer w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-gold transition-colors text-ink font-dm text-sm placeholder-transparent" placeholder="First Name" />
                    <label htmlFor="fname" className="absolute left-0 -top-3 text-xs text-gold uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-ink/40 peer-placeholder-shown:top-2 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-gold pointer-events-none">First Name</label>
                  </div>
                  <div className="relative group">
                    <input type="text" id="lname" className="peer w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-gold transition-colors text-ink font-dm text-sm placeholder-transparent" placeholder="Last Name" />
                    <label htmlFor="lname" className="absolute left-0 -top-3 text-xs text-gold uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-ink/40 peer-placeholder-shown:top-2 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-gold pointer-events-none">Last Name</label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <input type="tel" id="phone" className="peer w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-gold transition-colors text-ink font-dm text-sm placeholder-transparent" placeholder="Phone" />
                    <label htmlFor="phone" className="absolute left-0 -top-3 text-xs text-gold uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-ink/40 peer-placeholder-shown:top-2 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-gold pointer-events-none">Phone</label>
                  </div>
                   <div className="relative group">
                    <input type="email" id="email" className="peer w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-gold transition-colors text-ink font-dm text-sm placeholder-transparent" placeholder="Email" />
                    <label htmlFor="email" className="absolute left-0 -top-3 text-xs text-gold uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-ink/40 peer-placeholder-shown:top-2 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-gold pointer-events-none">Email</label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <select className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-gold text-ink font-dm text-sm">
                      <option>2 Guests</option>
                      <option>3-4 Guests</option>
                      <option>5-6 Guests</option>
                      <option>7-10 Guests</option>
                      <option>10+ (Group)</option>
                   </select>
                   <select className="w-full border-b border-ink/20 py-2 bg-transparent focus:outline-none focus:border-gold text-ink font-dm text-sm">
                      <option>Casual Dining</option>
                      <option>Birthday</option>
                      <option>Anniversary</option>
                      <option>Corporate</option>
                   </select>
                </div>

                <button type="button" className="w-full bg-forest text-cream font-dm uppercase text-xs tracking-[0.2em] py-4 rounded-sm hover:bg-gold hover:shadow-lg transition-all transform active:scale-95">
                  Confirm Request
                </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;