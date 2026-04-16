import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import Button from './Button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const headerClasses = `fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
    isScrolled 
      ? 'bg-[#111111]/95 backdrop-blur-xl border-white/10 shadow-base py-3' 
      : 'bg-[#111111] border-transparent py-5'
  }`;

  return (
    <header className={headerClasses}>
      <div className="container mx-auto px-6 max-w-[1200px] flex justify-between items-center h-16">
        
        {/* Logo Left */}
        <Link to="/" className="flex items-center gap-2">
            <img src="/images/logo.png" alt="Stonesera Logo" className="h-10 md:h-12 w-auto object-contain fallback-logo" onError={(e) => e.target.outerHTML = '<span class="font-sans text-2xl font-bold text-white uppercase tracking-widest">STONESERA</span>'} />
        </Link>

        {/* Desktop Nav Center */}
        <div className="hidden md:flex items-center absolute left-1/2 transform -translate-x-1/2">
          <nav className="flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-sans font-medium text-sm transition-colors duration-300 ${
                  location.pathname === link.path ? 'text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* CTA Right */}
        <div className="hidden md:block">
          <Button variant="primary" to="/contact" className="py-2.5 px-5 text-sm">Book a Free Consultation</Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-white focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-primary-dark border-b border-subtle shadow-base flex flex-col p-6 gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-white py-2 border-b border-gray-800 last:border-none"
            >
              {link.name}
            </Link>
          ))}
          <Button variant="primary" className="w-full justify-center mt-4 py-4" to="/contact">Book a Free Consultation</Button>
        </div>
      )}
    </header>
  );
};

export default Header;
