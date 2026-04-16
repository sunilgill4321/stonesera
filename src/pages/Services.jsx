import Button from '../components/Button';

const Services = () => {
  
  const services = [
    {
      title: "Increase Visibility",
      subtitle: "Be the Only Showroom They See.",
      desc: "When a homeowner decides to buy stone, they find your showroom first. We put you completely ahead of your competition.",
      img: "/images/service_attract_alt_1776063814592.png"
    },
    {
      title: "Inquiry Management",
      subtitle: "Never Miss a Buyer.",
      desc: "We ensure every single quote request and question is captured instantly via WhatsApp. You will never lose another massive order to a direct competitor.",
      img: "/images/hero_contact_1776063608871.png"
    },
    {
      title: "Sales Funnel",
      subtitle: "Predictable Walk-ins.",
      desc: "We transform casual online lookers into high-intent buyers standing physically on your showroom floor. You receive a steady, reliable stream of customers.",
      img: "/images/service_funnel_1776063626714.png"
    },
    {
      title: "Follow-Up System",
      subtitle: "Turn Hesitation to Sales.",
      desc: "A customer leaving your showroom to 'think about it' no longer means a lost sale. We effortlessly re-engage hesitant buyers to lock the deal.",
      img: "/images/service_convert_alt_1776063831225.png"
    },
    {
      title: "Reputation Growth",
      subtitle: "Become the Premium Authority.",
      desc: "We ensure your showroom is recognized as the most trusted name. Because of this unshakeable trust, buyers negotiate less with your sales team.",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Revenue Optimization",
      subtitle: "Maximize Your Bottom Line.",
      desc: "More traffic isn't enough; you need more profit. We help you systematically shift average retail orders into high-ticket verified luxury sales.",
      img: "https://images.unsplash.com/photo-1541888085934-8c886e00ea35?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <>
      <section className="relative w-full h-[450px] flex items-center">
        <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1505334086782-24e548238128?q=80&w=2070&auto=format&fit=crop')" }}></div>
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent"></div>
        <div className="container mx-auto px-6 max-w-[1200px] relative z-10 grid grid-cols-1 md:grid-cols-2 mt-12">
          <div>
            <h1 className="text-5xl md:text-6xl font-sans font-bold text-white mb-6 leading-[1.1] tracking-tight">
              A Complete System to Scale Your Showroom.
            </h1>
            <p className="text-xl text-gray-300 font-light leading-relaxed">
              We handle the growth. You focus on sourcing the best stone.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-section">
        <div className="container mx-auto px-6 max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((srv, idx) => (
              <div key={idx} className="bg-surface border border-subtle rounded-3xl shadow-base hover:shadow-hover transition-all duration-400 overflow-hidden flex flex-col hover:-translate-y-2 group">
                <div className="overflow-hidden h-64">
                    <img src={srv.img} alt={srv.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-10 flex-grow flex flex-col">
                  <span className="text-accent-green font-bold tracking-[0.2em] text-xs uppercase mb-3 block">0{idx + 1}. {srv.title}</span>
                  <h3 className="text-3xl font-serif font-bold text-primary-dark mb-5 leading-tight">{srv.subtitle}</h3>
                  <p className="text-muted font-light text-lg leading-relaxed mb-8 flex-grow">{srv.desc}</p>
                  <Button variant="secondary" href="https://wa.me/yourwhatsappnumber" className="w-full mt-auto text-sm py-4">Discuss Strategy</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="bg-[#0a0a0a] py-[120px] text-center text-white">
          <div className="container mx-auto px-6 max-w-4xl">
             <h2 className="text-5xl font-serif font-bold mb-12 text-white leading-tight">You focus on your showroom — <br/>we handle the growth.</h2>
             <Button variant="primary" to="/contact" className="px-12 py-6 text-lg">Book Your Growth Plan</Button>
          </div>
      </section>
    </>
  );
};

export default Services;
