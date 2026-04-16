import Button from '../components/Button';

const About = () => {
  return (
    <>
      <section className="relative w-full h-[450px] flex items-center">
        <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1588628566587-25e6488d01d4?q=80&w=2070&auto=format&fit=crop')" }}></div>
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent"></div>
        <div className="container mx-auto px-6 max-w-[1200px] relative z-10 grid grid-cols-1 md:grid-cols-2 mt-12">
          <div>
            <h1 className="text-5xl md:text-6xl font-sans font-bold text-white mb-6 leading-[1.1] tracking-tight">
              We Know the Stone Business Inside and Out.
            </h1>
            <p className="text-xl text-gray-300 font-light leading-relaxed">
              We are a specialized growth team dedicated exclusively to the luxury granite, marble, tile, and quartz industry. 
            </p>
          </div>
        </div>
      </section>

      <section className="py-section bg-surface">
        <div className="container mx-auto px-6 max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl font-serif font-bold mb-8 text-primary-dark">The "Growth Partner" Philosophy</h2>
            <p className="text-xl text-muted mb-6 font-light leading-relaxed">
              We understand the unique reality of running a showroom floor. It requires massive overhead, high-ticket inventory, and a sales cycle that generalist marketers simply don’t understand.
            </p>
            <p className="text-xl text-muted mb-10 font-light leading-relaxed">
              We exist to bridge the gap between your incredible stone inventory and the high-budget local buyers actively trying to find it. We eliminate the guesswork and build reliable systems so they walk through your doors.
            </p>
            <ul className="space-y-6 mb-12">
              <li className="flex items-center gap-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-green/20 text-accent-green font-bold">✓</span>
                <span className="text-primary-dark text-lg font-medium">Drive Immediate Foot Traffic</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-green/20 text-accent-green font-bold">✓</span>
                <span className="text-primary-dark text-lg font-medium">Capture Leads Instantly</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-green/20 text-accent-green font-bold">✓</span>
                <span className="text-primary-dark text-lg font-medium">Maximize Sales Floors</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-green/20 text-accent-green font-bold">✓</span>
                <span className="text-primary-dark text-lg font-medium">Secure Market Dominance</span>
              </li>
            </ul>
            <Button variant="secondary" to="/contact">Meet Your Partners</Button>
          </div>
          <div>
             <img src="https://images.unsplash.com/photo-1588628566587-25e6488d01d4?q=80&w=2070&auto=format&fit=crop" alt="Marble Slab Inspection" className="rounded-2xl shadow-heavy w-full object-cover transition-transform duration-700 hover:scale-[1.02]" />
          </div>
        </div>
      </section>

      <section className="py-[140px] bg-surface-light border-y border-subtle">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <blockquote className="text-4xl md:text-5xl font-serif italic text-primary-dark leading-tight">
            "We are not just a service provider — we are your growth partner."
          </blockquote>
        </div>
      </section>

      <section className="py-section bg-surface">
        <div className="container mx-auto px-6 max-w-[1200px] grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-surface-light border border-subtle p-16 rounded-3xl shadow-base hover:shadow-hover transition-shadow duration-300">
            <h3 className="text-3xl font-serif font-bold mb-6 text-primary-dark">Our Mission</h3>
            <p className="text-muted text-lg font-light leading-relaxed">
              Our mission is to help independent stone and tile showrooms absolutely dominate their local markets. We empower showroom owners to escape the stress of unpredictable walk-ins and reclaim their market share through guaranteed, scalable systems.
            </p>
          </div>
          <div className="bg-surface-light border border-subtle p-16 rounded-3xl shadow-base hover:shadow-hover transition-shadow duration-300">
            <h3 className="text-3xl font-serif font-bold mb-6 text-primary-dark">Our Vision</h3>
            <p className="text-muted text-lg font-light leading-relaxed">
              Our vision is to be the undisputed backbone of the global natural stone industry. We envision a future where dedicated showroom owners never have to worry about empty floors, dead leads, or unreliable marketing traps ever again.
            </p>
          </div>
        </div>
      </section>

    </>
  );
};

export default About;
