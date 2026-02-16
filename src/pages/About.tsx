import { Award, Users, Leaf, Target, CheckCircle, ArrowRight, FileCheck } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import WhatsAppFloat from '../components/layout/WhatsAppFloat';

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'We never compromise on quality. Every batch of vanilla beans undergoes rigorous testing and quality control.',
    },
    {
      icon: Users,
      title: 'Farmer Partnership',
      description: 'We work directly with local farmers, ensuring fair prices and sustainable livelihoods.',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Our farming practices protect the environment and ensure the long-term viability of vanilla cultivation.',
    },
    {
      icon: Target,
      title: 'Customer Focus',
      description: 'We tailor our products and services to meet the unique needs of each customer.',
    },
  ];

  const milestones = [
    { year: '2025', title: 'Company Founded', description: 'Started with a mission to bring Indonesian vanilla to the world.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage="about" />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img
            src="hero-about.jpg"
            alt="About Us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-vanilla-brown/85"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-vanilla-gold font-medium text-sm uppercase tracking-wider mb-4">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Our Story of Passion & Quality
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            From humble beginnings to becoming Indonesia&apos;s trusted vanilla exporter, 
            our journey is defined by commitment to excellence and sustainable practices.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Mission */}
            <div className="bg-vanilla-cream rounded-3xl p-8 md:p-10">
              <div className="w-14 h-14 bg-vanilla-brown rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Our Mission
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                To deliver the finest Indonesian vanilla products to global markets while 
                empowering local farmers through fair trade practices and sustainable 
                cultivation methods. We strive to be the bridge between Indonesian vanilla 
                heritage and the world.
              </p>
              <ul className="space-y-3">
                {[
                  'Provide premium quality vanilla beans',
                  'Support local farming communities',
                  'Promote sustainable agriculture',
                  'Ensure customer satisfaction',
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-vanilla-brown flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vision */}
            <div className="bg-vanilla-brown rounded-3xl p-8 md:p-10 text-white">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Our Vision
              </h2>
              <p className="text-white/80 leading-relaxed mb-6">
                To become the world&apos;s most trusted source of Indonesian vanilla, 
                recognized for uncompromising quality, ethical business practices, and 
                innovation in vanilla export. We envision a future where 
                Indonesian vanilla is synonymous with excellence.
              </p>
              <ul className="space-y-3">
                {[
                  'Global leader in vanilla export',
                  'Innovation in vanilla products',
                  'Sustainable farming champion',
                  'Trusted partner worldwide',
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-vanilla-gold flex-shrink-0" />
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="section-padding bg-vanilla-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="text-vanilla-brown font-medium text-sm uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              What We Stand For
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our core values guide every decision we make and every relationship we build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-vanilla-cream rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-vanilla-brown" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="text-vanilla-brown font-medium text-sm uppercase tracking-wider">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Milestones & Achievements
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our journey has just begun, and we are committed to growth and excellence in vanilla export.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-vanilla-gold/30"></div>
            
            <div className="space-y-8 md:space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                    <div className="bg-vanilla-cream rounded-2xl p-6 md:p-8">
                      <span className="inline-block bg-vanilla-brown text-white text-sm font-semibold px-4 py-1 rounded-full mb-3">
                        {milestone.year}
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Center Dot */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-vanilla-brown rounded-full border-4 border-white shadow-lg z-10"></div>
                  
                  {/* Empty Space */}
                  <div className="hidden md:block w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team/Farmers Section */}
      <section className="section-padding bg-vanilla-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-vanilla-brown font-medium text-sm uppercase tracking-wider">
                Our Farmers
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
                Empowering Local Communities
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our success is built on the dedication and expertise of local 
                farmers across Indonesia. We provide them with training, fair prices, and 
                a reliable market for their harvest, creating a sustainable ecosystem that 
                benefits everyone.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-xl p-5">
                  <div className="text-3xl font-bold text-vanilla-brown mb-1">20+</div>
                  <div className="text-gray-600 text-sm">Partner Farmers</div>
                </div>
                <div className="bg-white rounded-xl p-5">
                  <div className="text-3xl font-bold text-vanilla-brown mb-1">5+</div>
                  <div className="text-gray-600 text-sm">Farming Regions</div>
                </div>
              </div>

              <a
                href="contact.html"
                className="inline-flex items-center space-x-2 bg-vanilla-brown hover:bg-vanilla-light text-white font-semibold px-6 py-3 rounded-full transition-all duration-300"
              >
                <span>Partner With Us</span>
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="about-farm.jpg"
                  alt="Our Farmers"
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certification Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-vanilla-brown font-medium text-sm uppercase tracking-wider">
              Certifications
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Quality You Can Trust
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our products come with complete documentation to ensure compliance with international standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'COA', desc: 'Certificate of Analysis' },
              { name: 'Phytosanitary', desc: 'Plant Health Certificate' },
              { name: 'MSDS', desc: 'Material Safety Data Sheet' },
            ].map((cert, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-vanilla-cream rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileCheck className="w-10 h-10 text-vanilla-brown" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{cert.name}</h3>
                <p className="text-gray-600 text-sm">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default About;
