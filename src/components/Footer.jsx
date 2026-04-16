import { Link } from 'react-router-dom';
import Button from './Button';

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-white pt-20 border-t border-white/10" style={{ backgroundImage: "radial-gradient(#333 1px, transparent 1px)", backgroundSize: "20px 20px" }}>
      <div className="container mx-auto px-6 max-w-[1200px] flex flex-col items-center">
        
        {/* Top CTA area */}
        <p className="text-[#25D366] tracking-widest uppercase font-bold text-sm mb-3 text-center">Proven Results</p>
        <h2 className="text-4xl md:text-5xl font-sans font-bold mb-10 text-center tracking-tight">Client Success Stories</h2>
        
        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 w-full px-4">
           <div className="bg-[#1a1a1a] p-8 rounded-md border border-white/5 text-left shadow-lg hover:border-[#25D366]/50 transition-colors">
              <div className="text-[#25D366] tracking-widest text-lg mb-4">★★★★★</div>
              <p className="text-gray-300 text-[0.95rem] font-light mb-6 leading-relaxed">
                "Stonesera completely transformed our foot traffic. We used to rely entirely on random walk-ins, but now we're seeing 3X more contractors visiting our showroom every single week."
              </p>
              <div className="text-white font-bold tracking-wider uppercase text-sm">Elite Marbles & Granite</div>
           </div>
           
           <div className="bg-[#1a1a1a] p-8 rounded-md border border-white/5 text-left shadow-lg hover:border-[#25D366]/50 transition-colors md:-translate-y-4">
              <div className="text-[#25D366] tracking-widest text-lg mb-4">★★★★★</div>
              <p className="text-gray-300 text-[0.95rem] font-light mb-6 leading-relaxed">
                "We were wasting thousands on generic agencies. Stonesera plugged a WhatsApp framework directly into our operations, and our staff clsoes deals 40% faster now."
              </p>
              <div className="text-white font-bold tracking-wider uppercase text-sm">The Stone Collective</div>
           </div>

           <div className="bg-[#1a1a1a] p-8 rounded-md border border-white/5 text-left shadow-lg hover:border-[#25D366]/50 transition-colors">
              <div className="text-[#25D366] tracking-widest text-lg mb-4">★★★★★</div>
              <p className="text-gray-300 text-[0.95rem] font-light mb-6 leading-relaxed">
                "They actually understand how long the buyer journey is for luxury quartz. They built a system that actively follows up, turning hesitation into confirmed material orders effortlessly."
              </p>
              <div className="text-white font-bold tracking-wider uppercase text-sm">Premium Surfaces Inc.</div>
           </div>
        </div>

        <p className="text-xl text-gray-300 font-light mb-10 text-center">Get Started with a Free Consultation Today!</p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-20 z-10 relative">
            <Button variant="primary" to="/contact" className="py-4 px-8 text-[1rem]">Book Your Free Consultation</Button>
            <Button variant="white" href="https://wa.me/yourwhatsappnumber" icon="whatsapp" className="py-4 px-8 text-[1rem]">WhatsApp Us</Button>
        </div>

        {/* Bottom Links */}
        <div className="w-full border-t border-gray-800 pt-8 pb-10 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex gap-6 text-sm text-gray-400 font-medium tracking-wide flex-wrap justify-center">
              <Link to="/" className="hover:text-white transition-colors">Quick Links</Link>
              <span className="text-gray-700">|</span>
              <Link to="/services" className="hover:text-white transition-colors">Services</Link>
              <span className="text-gray-700">|</span>
              <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
              <span className="text-gray-700">|</span>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
           </div>
           
           <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-accent-green hover:text-white transition-colors">f</a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-accent-green hover:text-white transition-colors">t</a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-accent-green hover:text-white transition-colors">in</a>
           </div>
        </div>

        <div className="text-center pb-8 text-gray-600 text-xs tracking-wider uppercase font-semibold">
          &copy; {new Date().getFullYear()} Stonesera. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
