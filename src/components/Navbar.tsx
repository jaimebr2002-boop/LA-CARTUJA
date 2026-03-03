import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Sobre Nosotros', href: '#about' },
    { name: 'Carta', href: '#menu' },
    { name: 'Reseñas', href: '#reviews' },
    { name: 'Visítanos', href: '#visit' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center gap-3">
              <img 
                src="https://res.cloudinary.com/dfbsqy5ul/image/upload/v1772581467/251102180_4432968060105589_5493622387424374177_n_u9fbw0.jpg" 
                alt="La Cartuja Logo" 
                className="h-12 w-auto rounded-full border-2 border-white/20 shadow-sm"
                referrerPolicy="no-referrer"
              />
              <span className={`font-serif text-2xl font-bold tracking-wider ${isScrolled ? 'text-navy' : 'text-white'}`}>
                LA CARTUJA
              </span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium uppercase tracking-wider hover:text-wine transition-colors ${
                  isScrolled ? 'text-navy-light' : 'text-white/90'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservation"
              className={`px-6 py-2 rounded-full text-sm font-medium uppercase tracking-wider transition-colors ${
                isScrolled
                  ? 'bg-wine text-white hover:bg-wine-light'
                  : 'bg-white text-navy hover:bg-gray-100'
              }`}
            >
              Reservar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={isScrolled ? 'text-navy' : 'text-white'}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg border-t border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-4 text-base font-medium text-navy border-b border-gray-50 uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block mt-6 px-3 py-3 text-center text-base font-medium text-white bg-wine rounded-md uppercase tracking-wider"
            >
              Reservar Mesa
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
