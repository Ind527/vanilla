import { Shield, Clock, Truck, Headphones, CheckCircle, Star, TrendingUp, Award, Globe, Leaf } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import WhatsAppFloat from '../components/layout/WhatsAppFloat';

const WhyUs = () => {
  const advantages = [
    {
      icon: Shield,
      title: 'Quality Guarantee',
      description: 'Every batch of vanilla beans undergoes rigorous quality testing. We guarantee Grade A & B quality with full documentation.',
      features: ['Laboratory tested', 'COA provided', 'Phytosanitary certificate', 'Consistent standards'],
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'We understand the importance of timely delivery. Our efficient logistics ensure your orders arrive on schedule, every time.',
      features: ['On-time shipping', 'Real-time tracking', 'Express options', 'Global coverage'],
    },
    {
      icon: Truck,
      title: 'Secure Packaging',
      description: 'Our vanilla beans are packaged using industry-leading methods to preserve freshness and aroma during transit.',
      features: ['Vacuum sealed', 'Temperature controlled', 'Custom packaging', 'Damage protection'],
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Our dedicated customer support team is available around the clock to assist with any inquiries or concerns.',
      features: ['Multilingual support', 'Quick response', 'Technical advice', 'Order assistance'],
    },
  ];

  const differentiators = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Only the finest Grade A & B vanilla beans make it to our export line.',
    },
    {
      icon: Globe,
      title: 'Global Experience',
      description: 'Exporting to multiple countries with reliable logistics partners.',
    },
    {
      icon: Leaf,
      title: 'Sustainable Sourcing',
      description: 'Eco-friendly farming practices that protect the environment.',
    },
    {
      icon: TrendingUp,
      title: 'Competitive Pricing',
      description: 'Direct from farmers means better prices without middlemen.',
    },
    {
      icon: Shield,
      title: 'Full Documentation',
      description: 'Complete certificates: COA, Phytosanitary, and MSDS provided.',
    },
    {
      icon: Star,
      title: 'Custom Solutions',
      description: 'Tailored packaging and processing to meet your needs.',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Sourcing',
      description: 'We partner directly with local farmers across Indonesia to source the finest vanilla beans.',
    },
    {
      step: '02',
      title: 'Quality Control',
      description: 'Every batch undergoes rigorous testing and documentation preparation.',
    },
    {
      step: '03',
      title: 'Processing',
      description: 'Beans are carefully processed and packaged to preserve their premium quality.',
    },
    {
      step: '04',
      title: 'Delivery',
      description: 'Fast and secure shipping to your location anywhere in the world.',
    },
  ];

  const testimonials = [
    {
      name: 'Jean-Pierre Dubois',
      company: 'Dubois Patisserie, France',
      content: 'The quality of vanilla from Vanilla Nusantara is exceptional. Our customers can taste the difference in our pastries.',
      rating: 5,
    },
    {
      name: 'Sarah Mitchell',
      company: 'Artisan Flavors Inc., USA',
      content: 'Reliable supplier with consistent quality. Their customer service is outstanding and delivery is always on time.',
      rating: 5,
    },
    {
      name: 'Hans Mueller',
      company: 'Mueller Extracts GmbH, Germany',
      content: 'Complete documentation and excellent quality. Their commitment to quality is unmatched.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage="why-us" />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img
            src="hero-why-us.jpg"
            alt="Why Choose Us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-vanilla-brown/85"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-vanilla-gold font-medium text-sm uppercase tracking-wider mb-4">
            Why Choose Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            The Vanilla Nusantara Difference
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Discover why businesses worldwide trust us as their premium vanilla supplier. 
            Quality, reliability, and excellence in every bean.
          </p>
        </div>
      </section>

      {/* Key Advantages Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="text-vanilla-brown font-medium text-sm uppercase tracking-wider">
              Our Advantages
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Why We&apos;re the Best Choice
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We go above and beyond to ensure our customers receive the best vanilla 
              products and service experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="bg-vanilla-cream rounded-3xl p-6 md:p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-vanilla-brown rounded-2xl flex items-center justify-center flex-shrink-0">
                    <advantage.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {advantage.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {advantage.description}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {advantage.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-vanilla-brown flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section className="section-padding bg-vanilla-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="text-vanilla-brown font-medium text-sm uppercase tracking-wider">
              What Sets Us Apart
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Our Competitive Edge
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {differentiators.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-vanilla-cream rounded-xl flex items-center justify-center mb-5">
                  <item.icon className="w-7 h-7 text-vanilla-brown" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="text-vanilla-brown font-medium text-sm uppercase tracking-wider">
              Our Process
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              From Farm to Your Doorstep
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our streamlined process ensures quality at every step of the journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {process.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-vanilla-cream rounded-2xl p-6 md:p-8 h-full">
                  <span className="text-5xl font-bold text-vanilla-gold/30">
                    {step.step}
                  </span>
                  <h3 className="text-xl font-semibold text-gray-900 mt-4 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-0.5 bg-vanilla-gold"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-vanilla-brown">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="text-vanilla-gold font-medium text-sm uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-white/80 leading-relaxed">
              Don&apos;t just take our word for it. Here&apos;s what our valued customers have to say.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/20"
              >
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-vanilla-gold fill-vanilla-gold" />
                  ))}
                </div>
                <p className="text-white/90 leading-relaxed mb-6">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div>
                  <div className="text-white font-semibold">{testimonial.name}</div>
                  <div className="text-white/60 text-sm">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-vanilla-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Experience the Difference?
          </h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Join satisfied customers worldwide who trust Vanilla Nusantara 
            Export for their premium vanilla needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="contact.html"
              className="inline-flex items-center justify-center space-x-2 bg-vanilla-brown hover:bg-vanilla-light text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
            >
              <span>Get a Quote</span>
            </a>
            <a
              href="products.html"
              className="inline-flex items-center justify-center space-x-2 bg-white hover:bg-gray-50 text-vanilla-brown font-semibold px-8 py-4 rounded-full transition-all duration-300 border border-vanilla-brown"
            >
              <span>View Products</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default WhyUs;
