import Button from '../components/Button';
import { MapPin, Settings2, BarChart3, TrendingUp, Building2, LineChart } from 'lucide-react';
import BlogGrid from '../components/BlogGrid';
import FAQ from '../components/FAQ';

const Home = () => {
  const marbleBg = {
    backgroundImage: "url('https://images.unsplash.com/photo-1586521995568-39abaa0c2311?q=80&w=2070&auto=format&fit=crop')",
    backgroundBlendMode: "overlay",
    backgroundColor: "rgba(255, 255, 255, 0.93)"
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[600px] md:h-[700px] flex items-center">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')" }}
        ></div>
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>

        <div className="container mx-auto px-6 max-w-[1200px] relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-12">
          <div>
            <h1 className="text-5xl md:text-[54px] font-sans font-bold text-white leading-[1.1] mb-2 tracking-tight">
              Grow Your Stone Showroom.
            </h1>
            <h1 className="text-5xl md:text-[54px] font-sans font-bold text-[#25D366] leading-[1.1] mb-6 tracking-tight">
              Boost Your Sales.
            </h1>
            <p className="text-lg text-gray-300 font-light mb-10 max-w-lg">
              From Visibility to Sales — We Handle Everything
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" to="/contact" className="py-3 px-6 shadow-heavy">Book Your Free Consultation</Button>
              <Button variant="white" href="https://wa.me/yourwhatsappnumber" icon="whatsapp" className="py-3 px-6 shadow-heavy">WhatsApp Us</Button>
            </div>
          </div>

          <div className="hidden md:flex flex-col gap-6 items-end justify-center">
             <div className="bg-black/60 backdrop-blur-md border px-6 py-4 rounded-md border-white/10 flex items-center gap-4 w-72">
                 <span className="text-4xl font-bold text-[#25D366]">+25%</span>
                 <span className="text-white text-sm font-semibold leading-tight">Visibility<br/>Growth</span>
             </div>
             <div className="bg-black/60 backdrop-blur-md border px-6 py-4 rounded-md border-white/10 flex items-center gap-4 w-72 mr-10">
                 <span className="text-4xl font-bold text-[#25D366]">+15%</span>
                 <span className="text-white text-sm font-semibold leading-tight">Monthly<br/>Footfall Increase</span>
             </div>
          </div>
        </div>
      </section>

      {/* Global Stats Banner */}
      <section className="bg-[#0a0a0a] border-y border-white/5 py-12">
        <div className="container mx-auto px-6 max-w-[1200px] grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x divide-white/10">
          <div className="text-center">
            <h3 className="text-4xl md:text-5xl font-sans font-bold text-white mb-2 tracking-tight">450<span className="text-accent-green">+</span></h3>
            <p className="font-bold text-gray-500 text-xs tracking-widest uppercase">Showrooms Scaled</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl md:text-5xl font-sans font-bold text-white mb-2 tracking-tight">1.2<span className="text-accent-green">M</span></h3>
            <p className="font-bold text-gray-500 text-xs tracking-widest uppercase">Sq. Ft. Stone Moved</p>
          </div>
          <div className="text-center lg:border-l lg:border-white/10">
            <h3 className="text-4xl md:text-5xl font-sans font-bold text-white mb-2 tracking-tight">8<span className="text-accent-green">X</span></h3>
            <p className="font-bold text-gray-500 text-xs tracking-widest uppercase">Average ROI Growth</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl md:text-5xl font-sans font-bold text-white mb-2 tracking-tight">$50<span className="text-accent-green">M</span></h3>
            <p className="font-bold text-gray-500 text-xs tracking-widest uppercase">Client Revenue Tracked</p>
          </div>
        </div>
      </section>

      {/* Complete Growth Solution (Marble Background) */}
      <section className="py-20 relative bg-cover bg-center" style={marbleBg}>
        <div className="container mx-auto px-6 max-w-[1200px] relative z-10">
          <h2 className="text-3xl lg:text-4xl font-sans font-bold text-center text-primary-dark mb-14 tracking-tight">Complete Growth Solution for Your Showroom</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/95 backdrop-blur-sm p-10 rounded-md shadow-base text-center border-t-[3px] border-[#25D366]">
              <div className="text-5xl font-sans font-bold text-[#25D366] mb-4">+40%</div>
              <div className="text-lg font-bold text-primary-dark mb-4">More Visibility in Your Area</div>
              <p className="text-muted text-sm font-light leading-relaxed">Stop losing customers to your competitors by owning your local search completely.</p>
            </div>
            
            <div className="bg-white/95 backdrop-blur-sm p-10 rounded-md shadow-base text-center border-t-[3px] border-[#25D366]">
              <div className="text-5xl font-sans font-bold text-primary-dark mb-4">3X</div>
              <div className="text-lg font-bold text-primary-dark mb-4">Higher Lead Conversion</div>
              <p className="text-muted text-sm font-light leading-relaxed">We ensure every lead is followed up with proven sales conversion strategies.</p>
            </div>

            <div className="bg-white/95 backdrop-blur-sm p-10 rounded-md shadow-base text-center border-t-[3px] border-[#25D366]">
              <div className="text-5xl font-sans font-bold text-[#25D366] mb-4">15-20%</div>
              <div className="text-lg font-bold text-primary-dark mb-4">Revenue Growth <span className="font-light block test-sm mt-1">Month on Month</span></div>
              <p className="text-muted text-sm font-light leading-relaxed">Our system directly boosts showroom visits to scale your material orders.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy Section (Solid White) */}
      <section className="bg-white py-24 text-center">
        <div className="container mx-auto px-6 max-w-[1000px]">
          <h2 className="text-3xl lg:text-4xl font-sans font-bold mb-16 text-primary-dark tracking-tight">Our Exclusive Strategy for Your Showroom</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-subtle">
            <div className="flex flex-col items-center p-4">
              <div className="bg-surface-light p-5 rounded-md mb-6 relative">
                 <MapPin size={48} className="text-primary-dark relative z-10" />
                 <div className="w-4 h-4 bg-[#25D366] absolute bottom-4 right-4 rounded-full z-0"></div>
              </div>
              <h3 className="text-xl font-bold text-primary-dark mb-2">Pincode Wise Only</h3>
              <p className="text-muted text-sm">One Showroom Partner</p>
            </div>

            <div className="flex flex-col items-center p-4">
              <div className="bg-surface-light p-5 rounded-md mb-6 relative">
                 <Settings2 size={48} className="text-primary-dark relative z-10" />
                 <div className="w-8 h-2 bg-[#25D366] absolute bottom-2 right-4 rounded-sm z-0"></div>
              </div>
              <h3 className="text-xl font-bold text-primary-dark mb-2">End-to-End System Process</h3>
              <p className="text-muted text-sm">Everything handled for you</p>
            </div>

            <div className="flex flex-col items-center p-4">
              <div className="bg-surface-light p-5 rounded-md mb-6 relative">
                 <BarChart3 size={48} className="text-primary-dark relative z-10" />
                 <TrendingUp size={24} className="text-[#25D366] absolute top-2 right-2" />
              </div>
              <h3 className="text-xl font-bold text-primary-dark mb-2">Your Sales, Our<br/>Committed Effort</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section (Marble Background) */}
      <section className="py-24 relative bg-cover bg-center" style={marbleBg}>
        <div className="container mx-auto px-6 max-w-[1200px] relative z-10">
          
          <h2 className="text-3xl lg:text-4xl font-sans font-bold text-center mb-16 text-primary-dark tracking-tight">How Stonesera Drives Your Success</h2>

          {/* Top floating mini cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
             <div className="bg-white/95 backdrop-blur-sm p-6 rounded-md shadow-base flex flex-col items-start border-l-[6px] border-[#25D366]">
                <div className="flex items-center gap-4 mb-3">
                   <TrendingUp className="text-primary-dark p-2 bg-surface-light rounded-sm" size={44} />
                   <div>
                     <span className="text-3xl font-bold text-primary-dark block leading-none">10%</span>
                     <span className="text-[13px] font-bold uppercase tracking-wider text-muted mt-1 block">More Visibility<br/>in Your Area</span>
                   </div>
                </div>
                <p className="text-sm text-muted font-light leading-relaxed">We bring more leads into your funnel. From online to offline precisely.</p>
             </div>

             <div className="bg-white/95 backdrop-blur-sm p-6 rounded-md shadow-base flex flex-col items-start border-l-[6px] border-[#25D366]">
                <div className="flex items-center gap-4 mb-3">
                   <Building2 className="text-[#25D366] p-2 bg-surface-light rounded-sm" size={44} />
                   <div>
                     <span className="text-3xl font-bold text-primary-dark block leading-none">3X</span>
                     <span className="text-[13px] font-bold uppercase tracking-wider text-muted mt-1 block">Higher Lead<br/>System Process</span>
                   </div>
                </div>
                <p className="text-sm text-muted font-light leading-relaxed">We follow up every lead instantly. You focus entirely on your showroom.</p>
             </div>

             <div className="bg-white/95 backdrop-blur-sm p-6 rounded-md shadow-base flex flex-col items-start border-l-[6px] border-[#25D366]">
                <div className="flex items-center gap-4 mb-3">
                   <LineChart className="text-primary-dark p-2 bg-surface-light rounded-sm" size={44} />
                   <div>
                     <span className="text-3xl font-bold text-primary-dark block leading-none">+15-20%</span>
                     <span className="text-[13px] font-bold uppercase tracking-wider text-muted mt-1 block">Revenue Growth<br/>Month</span>
                   </div>
                </div>
                <p className="text-sm text-muted font-light leading-relaxed">We secure your footfall inside your funnel constantly scaling growth.</p>
             </div>
          </div>

          {/* Bottom Image Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Attract Image (Online Strategy / Visibility) */}
            <div className="bg-white rounded-md shadow-base overflow-hidden flex flex-col group">
              <img src="/images/service_attract_alt_1776063814592.png" alt="Attract Leads" className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="p-8 text-center border-b-[6px] border-transparent group-hover:border-[#25D366] transition-colors bg-white relative z-10">
                <h3 className="text-2xl font-bold text-primary-dark tracking-widest mb-3 uppercase">Attract</h3>
                <p className="text-sm text-muted leading-relaxed font-light">We bring more leads into your funnel.<br/>From online visibility to offline action.</p>
              </div>
            </div>

            {/* Convert Image (Sales / Handshake / Deal) */}
            <div className="bg-white rounded-md shadow-base overflow-hidden flex flex-col group">
              <img src="/images/service_convert_alt_1776063831225.png" alt="Convert Leads" className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="p-8 text-center border-b-[6px] border-transparent group-hover:border-[#25D366] transition-colors bg-white relative z-10">
                <h3 className="text-2xl font-bold text-primary-dark tracking-widest mb-3 uppercase">Convert</h3>
                <p className="text-sm text-muted leading-relaxed font-light">We follow up every lead for you.<br/>You focus on your showroom floor.</p>
              </div>
            </div>

            {/* Grow Image (Rich Showroom / Expanding Business) */}
            <div className="bg-white rounded-md shadow-base overflow-hidden flex flex-col group">
              <img src="/images/service_funnel_1776063626714.png" alt="Grow Revenue" className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="p-8 text-center border-b-[6px] border-transparent group-hover:border-[#25D366] transition-colors bg-white relative z-10">
                <h3 className="text-2xl font-bold text-primary-dark tracking-widest mb-3 uppercase">Grow</h3>
                <p className="text-sm text-muted leading-relaxed font-light">We boost your footfall and sales.<br/>Scalability month after month.</p>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      <BlogGrid />
      <FAQ />

    </>
  );
};

export default Home;
