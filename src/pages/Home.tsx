import { ArrowRight, Award, Globe, Leaf, TrendingUp, CheckCircle, MessageCircle } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import WhatsAppFloat from '../components/layout/WhatsAppFloat';

const Home = () => {
  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Grade A & B vanilla beans with exceptional aroma and flavor profile.',
    },
    {
      icon: Globe,
      title: 'Global Export',
      description: 'Shipping to over 30 countries worldwide with reliable logistics.',
    },
    {
      icon: Leaf,
      title: 'Sustainable Farming',
      description: 'Eco-friendly cultivation practices supporting local farmers.',
    },
    {
      icon: TrendingUp,
      title: 'Competitive Pricing',
      description: 'Best market prices without compromising on quality.',
    },
  ];

  const stats = [
    { value: '1+', label: 'Years Experience' },
    { value: '10+', label: 'Countries Exported' },
    { value: '50+', label: 'Happy Clients' },
    { value: '100+', label: 'Tons Exported' },
  ];

  const whatsappUrl = `https://wa.me/+6285185220549?text=${encodeURIComponent('Halo Vanilla Nusantara Export, saya tertarik dengan produk Anda.')}`;

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage="home" />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="hero-vanilla.jpg"
            alt="Vanilla Beans"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-white/90 text-sm font-medium">
                Premium Indonesian Vanilla Exporter
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Exporting the Finest{' '}
              <span className="text-vanilla-gold">Vanilla Beans</span> to the World
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              Vanilla Nusantara Export delivers premium quality Indonesian vanilla beans 
              to global markets. Experience the authentic taste of Nusantara.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="products.html"
                className="inline-flex items-center justify-center space-x-2 bg-vanilla-gold hover:bg-vanilla-gold/90 text-vanilla-brown font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <span>Explore Products</span>
                <ArrowRight size={20} />
              </a>
              <a
                href="contact.html"
                className="inline-flex items-center justify-center space-x-2 bg-white hover:bg-gray-100 text-vanilla-brown font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg"
              >
                <span>Get a Quote</span>
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/70 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-vanilla-cream py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-vanilla-brown mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="text-vanilla-brown font-medium text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              The Vanilla Nusantara Advantage
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We combine traditional farming methods with modern quality control 
              to deliver the finest vanilla products to our global customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="vanilla-card p-6 md:p-8 text-center hover-lift"
              >
                <div className="w-16 h-16 bg-vanilla-cream rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-vanilla-brown" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section-padding bg-vanilla-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="about-farm.jpg"
                  alt="Vanilla Farm"
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 hidden md:block">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-vanilla-brown rounded-full flex items-center justify-center">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-vanilla-brown">COA</div>
                    <div className="text-gray-600 text-sm">Certified</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="text-vanilla-brown font-medium text-sm uppercase tracking-wider">
                About Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
                Bringing Indonesian Vanilla Excellence to the World
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Founded in 2025, Vanilla Nusantara Export has quickly established itself as 
                one of Indonesia&apos;s promising vanilla bean exporters. We work directly with local 
                farmers across the archipelago to source the finest vanilla beans, ensuring 
                fair trade practices and sustainable farming methods.
              </p>
              
              <ul className="space-y-3 mb-8">
                {[
                  'Direct partnership with local farmers',
                  'Rigorous quality control at every stage',
                  'Sustainable and eco-friendly practices',
                  'Full traceability from farm to export',
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-vanilla-brown flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="about.html"
                className="inline-flex items-center space-x-2 text-vanilla-brown font-semibold hover:text-vanilla-light transition-colors"
              >
                <span>Learn More About Us</span>
                <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="text-vanilla-brown font-medium text-sm uppercase tracking-wider">
              Our Products
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Premium Vanilla Beans
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We specialize in exporting Grade A and Grade B vanilla beans, 
              carefully selected to meet the highest quality standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'Vanilla Beans Grade A',
                image: 'vanilla-beans-premium.jpg',
                description: 'Premium whole vanilla beans, 16-20cm, perfect for gourmet applications',
              },
              {
                name: 'Vanilla Beans Grade B',
                image: 'vanilla-beans-premium.jpg',
                description: 'Quality vanilla beans, 14-18cm, ideal for extract production',
              },
            ].map((product, index) => (
              <div
                key={index}
                className="vanilla-card overflow-hidden group hover-lift"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  <a
                    href="products.html"
                    className="text-vanilla-brown font-medium text-sm hover:text-vanilla-light transition-colors inline-flex items-center space-x-1"
                  >
                    <span>View Details</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="products.html"
              className="inline-flex items-center space-x-2 bg-vanilla-brown hover:bg-vanilla-light text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
            >
              <span>View All Products</span>
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-28">
        <div className="absolute inset-0">
          <img
            src="vanilla-beans-premium.jpg"
            alt="Vanilla Beans"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-vanilla-brown/90"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Experience Premium Indonesian Vanilla?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Contact us today to discuss your vanilla requirements and get a customized 
            quote for your business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="contact.html"
              className="inline-flex items-center justify-center space-x-2 bg-vanilla-gold hover:bg-vanilla-gold/90 text-vanilla-brown font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <span>Get a Quote</span>
              <ArrowRight size={20} />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <MessageCircle size={20} />
              <span>Chat WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Home;
