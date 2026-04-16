import Button from '../components/Button';
import { MapPin, Phone, Mail, Clock, Lock, Clock3, Zap, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#0a0a0a] pt-32 pb-24 border-b border-white/10">
        {/* Massive Background Setup */}
        <div className="fixed inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1586521995568-39abaa0c2311?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay pointer-events-none"></div>
        <div className="fixed inset-0 z-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a] pointer-events-none"></div>

        {/* Global Heading */}
        <div className="container mx-auto px-6 max-w-[1200px] relative z-10 text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
               <div className="h-[2px] w-12 bg-accent-green"></div>
               <h1 className="text-sm md:text-md font-sans font-bold text-gray-400 tracking-[0.2em] uppercase">Connect</h1>
               <div className="h-[2px] w-12 bg-accent-green"></div>
            </div>
            <h2 className="text-4xl md:text-6xl font-sans font-bold text-white tracking-tight">
               Get in Touch with Stonesera
            </h2>
        </div>

        <div className="container mx-auto px-6 max-w-[1100px] grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
             {/* Welcome Card */}
             <div className="bg-[#111111]/80 backdrop-blur-md rounded-xl p-8 border border-white/10 shadow-2xl flex flex-col gap-2 hover:border-white/20 transition-colors">
                <div className="font-bold text-xl text-white flex items-center gap-3">
                  <span className="text-2xl">👋</span> Welcome to the Future
                </div>
                <p className="text-gray-400 text-[15px] font-light">Let's build something amazing together.</p>
             </div>

             {/* Address Card */}
             <div className="bg-[#111111]/80 backdrop-blur-md rounded-xl p-8 border border-white/10 shadow-2xl flex flex-col gap-4 hover:border-white/20 transition-colors mt-2">
                <div className="font-bold text-sm tracking-widest uppercase text-white flex items-center gap-3">
                  <span className="p-2 bg-red-500/10 rounded text-red-500"><MapPin size={18} /></span> Visit Us
                </div>
                <p className="text-gray-400 text-[15px] font-light leading-relaxed">
                  Jaipur Electronic Market, Ridhi Siddhi,<br/>
                  Jaipur, Rajasthan - 302018
                </p>
             </div>

             {/* Split Contact Cards */}
             <div className="grid grid-cols-2 gap-4 mt-2">
               {/* Call */}
               <div className="bg-[#111111]/80 backdrop-blur-md rounded-xl p-6 border border-white/10 shadow-2xl flex flex-col gap-3 hover:border-white/20 transition-colors">
                  <div className="font-bold text-xs tracking-widest uppercase text-white flex items-center gap-2">
                    <span className="text-accent-green"><Phone size={14} /></span> Call Us
                  </div>
                  <p className="text-gray-300 text-sm font-medium">+91 9929151471</p>
               </div>
               {/* Email */}
               <div className="bg-[#111111]/80 backdrop-blur-md rounded-xl p-6 border border-white/10 shadow-2xl flex flex-col gap-3 hover:border-white/20 transition-colors">
                  <div className="font-bold text-xs tracking-widest uppercase text-white flex items-center gap-2">
                    <span className="text-blue-400"><Mail size={14} /></span> Email Us
                  </div>
                  <p className="text-gray-300 text-sm font-medium truncate">info@stonesera.com</p>
               </div>
             </div>

             {/* Hours Card */}
             <div className="bg-[#111111]/80 backdrop-blur-md rounded-xl p-8 border border-white/10 shadow-2xl flex flex-col gap-4 hover:border-white/20 transition-colors mt-2">
                <div className="font-bold text-sm tracking-widest uppercase text-white flex items-center gap-3">
                  <span className="p-2 bg-yellow-500/10 rounded text-yellow-500"><Clock size={18} /></span> Business Hours
                </div>
                <p className="text-gray-400 text-[15px] font-light leading-relaxed flex justify-between border-b border-white/5 pb-2">
                  <span>Mon - Sat</span> <span className="text-white">9:00 AM - 7:00 PM</span>
                </p>
                <p className="text-gray-400 text-[15px] font-light leading-relaxed flex justify-between">
                  <span>Sunday</span> <span className="text-white">Closed</span>
                </p>
             </div>
          </div>

          {/* Right Column: Demo Form */}
          <div className="lg:col-span-7 bg-[#111111]/90 backdrop-blur-xl rounded-xl p-8 md:p-12 border border-white/10 shadow-2xl flex flex-col">
             <h2 className="text-3xl font-sans font-bold text-white mb-2 tracking-tight">Schedule Your Demo</h2>
             <p className="text-gray-400 font-light mb-10 text-[15px]">Fill out the form below and we'll connect within 24 hours.</p>
             
             <form className="flex flex-col gap-5 flex-grow" onSubmit={(e) => { e.preventDefault(); alert('Demo Requested!'); }}>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                   <input type="text" placeholder="First Name" className="w-full bg-white/5 border border-white/10 p-4 rounded-md font-light text-[15px] text-white focus:outline-none focus:border-accent-green focus:bg-white/10 transition-colors shadow-inner placeholder-gray-500" required />
                   <input type="text" placeholder="Last Name" className="w-full bg-white/5 border border-white/10 p-4 rounded-md font-light text-[15px] text-white focus:outline-none focus:border-accent-green focus:bg-white/10 transition-colors shadow-inner placeholder-gray-500" required />
                </div>
                
                <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 p-4 rounded-md font-light text-[15px] text-white focus:outline-none focus:border-accent-green focus:bg-white/10 transition-colors shadow-inner placeholder-gray-500" required />
                
                <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 p-4 rounded-md font-light text-[15px] text-white focus:outline-none focus:border-accent-green focus:bg-white/10 transition-colors shadow-inner placeholder-gray-500" required />
                
                <textarea placeholder="Tell us about your needs..." rows="5" className="w-full bg-white/5 border border-white/10 p-4 rounded-md font-light text-[15px] text-white focus:outline-none focus:border-accent-green focus:bg-white/10 transition-colors shadow-inner placeholder-gray-500 resize-none" required></textarea>

                <Button variant="primary" type="submit" className="w-full py-5 mt-4 font-bold tracking-widest uppercase text-[15px] shadow-[0_0_20px_rgba(37,211,102,0.3)]">Complete Submission</Button>
             </form>

             {/* Footer Trust Markers */}
             <div className="flex flex-wrap items-center justify-between mt-10 pt-8 border-t border-white/10 text-gray-400 gap-4">
                 <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase"><span className="text-yellow-600"><Lock size={14} /></span> Secure</div>
                 <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase"><span className="text-white"><Clock3 size={14} /></span> 24/7</div>
                 <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase"><span className="text-yellow-500"><Zap size={14} /></span> Fast</div>
                 <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase"><span className="text-accent-green"><CheckCircle2 size={14} /></span> Simple</div>
             </div>

          </div>

        </div>
      </section>
    </>
  );
};

export default Contact;
