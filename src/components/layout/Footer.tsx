import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, FileCheck } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: 'index.html' },
    { name: 'About Us', href: 'about.html' },
    { name: 'Why Us', href: 'why-us.html' },
    { name: 'Products', href: 'products.html' },
    { name: 'Blogs', href: 'blogs.html' },
    { name: 'Contact', href: 'contact.html' },
  ];

  const products = [
    'Vanilla Beans Grade A',
    'Vanilla Beans Grade B',
  ];

  return (
    <footer className="bg-vanilla-brown text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <img
              src="logo.png"
              alt="Vanilla Nusantara Export"
              className="h-20 mb-6 brightness-0 invert"
            />
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Premium Indonesian vanilla beans exporter committed to delivering 
              the finest quality Grade A & B vanilla products to customers worldwide.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-vanilla-gold transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Our Products</h3>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product}>
                  <a
                    href="products.html"
                    className="text-white/80 hover:text-vanilla-gold transition-colors text-sm"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-vanilla-gold flex-shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm">
                  Jl. Vanilla No. 123, Jakarta Selatan, Indonesia
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-vanilla-gold flex-shrink-0" />
                <a
                  href="tel:+6285185220549"
                  className="text-white/80 hover:text-vanilla-gold transition-colors text-sm"
                >
                  +62 851 8522 0549
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-vanilla-gold flex-shrink-0" />
                <a
                  href="mailto:export@vanillanusantaraexport.site"
                  className="text-white/80 hover:text-vanilla-gold transition-colors text-sm"
                >
                  export@vanillanusantaraexport.site
                </a>
              </li>
            </ul>
            
            <div className="mt-6 pt-6 border-t border-white/10">
              <h4 className="text-sm font-medium mb-3 flex items-center">
                <FileCheck className="w-4 h-4 mr-2 text-vanilla-gold" />
                Certificates
              </h4>
              <div className="flex flex-wrap gap-2">
                {['COA', 'Phytosanitary', 'MSDS'].map((cert) => (
                  <span key={cert} className="text-xs bg-white/10 text-white/80 px-2 py-1 rounded">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-white/60 text-sm text-center md:text-left">
              &copy; 2025 - {currentYear} Vanilla Nusantara Export. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <a
                href="#"
                className="text-white/60 hover:text-white text-sm transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-white text-sm transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
