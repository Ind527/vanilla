import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage?: string;
}

const Navbar = ({ currentPage = 'home' }: NavbarProps) => {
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
    { name: 'Home', href: 'index.html', id: 'home' },
    { name: 'About Us', href: 'about.html', id: 'about' },
    { name: 'Why Us', href: 'why-us.html', id: 'why-us' },
    { name: 'Products', href: 'products.html', id: 'products' },
    { name: 'Blogs', href: 'blogs.html', id: 'blogs' },
    { name: 'Contact', href: 'contact.html', id: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo - Protruding Effect */}
          <a href="index.html" className="relative flex items-center">
            <div className="logo-protrude">
              <img
                src="logo.png"
                alt="Vanilla Nusantara Export"
                className={`transition-all duration-300 ${
                  isScrolled ? 'h-16 md:h-20' : 'h-20 md:h-28'
                }`}
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  currentPage === link.id
                    ? 'bg-vanilla-brown text-white'
                    : isScrolled
                    ? 'text-gray-700 hover:text-vanilla-brown hover:bg-vanilla-cream'
                    : 'text-white hover:text-vanilla-gold hover:bg-white/10'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled
                ? 'text-vanilla-brown hover:bg-vanilla-cream'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4">
            <div className="bg-white rounded-2xl shadow-xl p-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    currentPage === link.id
                      ? 'bg-vanilla-brown text-white'
                      : 'text-gray-700 hover:bg-vanilla-cream hover:text-vanilla-brown'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
