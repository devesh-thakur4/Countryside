import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-[#050e08] text-cream pt-20 pb-8 border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        
        {/* Brand */}
        <div className="space-y-6">
          <div>
            <h3 className="font-playfair text-2xl">Countryside <span className="text-gold italic">Meadows</span></h3>
            <p className="font-dm text-xs text-gold tracking-widest mt-1">WHERE NATURE SETS THE TABLE</p>
          </div>
          <p className="font-dm text-fog font-light text-sm leading-6 max-w-xs">
            A sanctuary where culinary artistry meets the tranquility of nature. Experience Bhopal's most beloved green escape.
          </p>
          <div className="flex gap-4">
             {['FB', 'IG', 'TW'].map(social => (
               <a key={social} href="#" className="w-10 h-10 rounded-full border border-cream/10 flex items-center justify-center text-xs hover:border-gold hover:text-gold hover:bg-gold/10 transition-all">
                 {social}
               </a>
             ))}
          </div>
        </div>

        {/* Links */}
        <div className="md:pl-12">
           <h4 className="font-fell text-gold text-xs tracking-[0.2em] mb-6">EXPLORE</h4>
           <ul className="space-y-3 font-dm text-sm text-fog">
             {['About Us', 'Our Menu', 'The Experience', 'Visual Gallery', 'Guest Reviews', 'Reservations'].map(link => (
               <li key={link}><a href="#" className="hover:text-gold transition-colors">{link}</a></li>
             ))}
           </ul>
        </div>

        {/* Contact */}
        <div>
           <h4 className="font-fell text-gold text-xs tracking-[0.2em] mb-6">VISIT US</h4>
           <address className="font-dm text-sm text-fog not-italic space-y-2 leading-6 mb-6">
             Kerwa Dam Road<br/>
             Near Sakshi Dhaba, NLIU Campus Road<br/>
             Bhopal, MP 462044
           </address>
           <p className="text-gold font-dm text-lg mb-1">+91 62643 93007</p>
           <div className="flex items-center gap-2 mt-4">
             <span className="w-2 h-2 bg-green-500 rounded-full"></span>
             <span className="text-xs uppercase tracking-widest text-fog">Open Daily 11:30 AM - 12:00 AM</span>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-cream/5 flex flex-col md:flex-row justify-between items-center text-xs font-dm text-fog/50">
        <p>© 2026 Countryside Meadows, Bhopal. All Rights Reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-cream">Privacy Policy</a>
          <a href="#" className="hover:text-cream">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;