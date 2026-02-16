import { useState } from 'react';
import { ArrowRight, CheckCircle, Package, Mail, FileCheck } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import WhatsAppFloat from '../components/layout/WhatsAppFloat';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: 'Vanilla Beans Grade A',
      image: 'vanilla-beans-premium.jpg',
      shortDesc: 'Premium whole vanilla beans for gourmet applications',
      fullDesc: `Our Premium Grade A vanilla beans are carefully hand-selected for their exceptional quality. Each bean measures 16-20cm in length, with a high vanillin content of 2.0-2.5% and moisture content of 25-30%. These beans are perfect for gourmet cooking, baking, and premium extract production.

Grade A beans are characterized by their pliable, oily surface, rich dark brown to black color, and intense vanilla aroma. They are the highest quality vanilla beans available, making them ideal for applications where appearance and flavor are paramount.`,
      specs: [
        'Length: 16-20cm',
        'Vanillin content: 2.0-2.5%',
        'Moisture: 25-30%',
        'Color: Dark brown to black',
        'Aroma: Rich, sweet, creamy',
        'Texture: Pliable, oily surface',
      ],
      packaging: ['1kg vacuum pack', '5kg vacuum pack', '10kg vacuum pack', 'Custom packaging available'],
      certificates: ['COA (Certificate of Analysis)', 'Phytosanitary Certificate', 'MSDS'],
      price: 'Contact for pricing',
      grade: 'Grade A',
    },
    {
      id: 2,
      name: 'Vanilla Beans Grade B',
      image: 'vanilla-beans-premium.jpg',
      shortDesc: 'Quality vanilla beans for extract production',
      fullDesc: `Our Grade B vanilla beans offer excellent value for extract production and industrial applications. While they may have slight cosmetic imperfections, they deliver outstanding flavor and aroma at a more affordable price point.

Grade B beans typically measure 14-18cm in length with a vanillin content of 1.5-2.0% and moisture content of 20-25%. These beans are perfect for making vanilla extract, flavoring applications, and industrial processing where visual appearance is less critical.`,
      specs: [
        'Length: 14-18cm',
        'Vanillin content: 1.5-2.0%',
        'Moisture: 20-25%',
        'Color: Brown to dark brown',
        'Aroma: Rich vanilla flavor',
        'Best for: Extract production',
      ],
      packaging: ['1kg vacuum pack', '5kg vacuum pack', '10kg vacuum pack', 'Bulk orders'],
      certificates: ['COA (Certificate of Analysis)', 'Phytosanitary Certificate', 'MSDS'],
      price: 'Contact for pricing',
      grade: 'Grade B',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage="products" />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img
            src="hero-products.jpg"
            alt="Our Products"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-vanilla-brown/85"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-vanilla-gold font-medium text-sm uppercase tracking-wider mb-4">
            Our Products
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Premium Vanilla Beans
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            We specialize in exporting Grade A and Grade B Indonesian vanilla beans, 
            carefully selected to meet the highest international standards.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {products.map((product) => (
              <div
                key={product.id}
                className="vanilla-card overflow-hidden group hover-lift"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`text-white text-xs font-medium px-4 py-1 rounded-full ${
                      product.grade === 'Grade A' ? 'bg-vanilla-gold' : 'bg-vanilla-brown'
                    }`}>
                      {product.grade}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {product.shortDesc}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
                      <FileCheck className="w-4 h-4 mr-2 text-vanilla-brown" />
                      Certificates Included
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {product.certificates.map((cert, idx) => (
                        <span key={idx} className="text-xs bg-vanilla-cream text-vanilla-brown px-3 py-1 rounded-full">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <span className="text-vanilla-brown font-semibold">
                      {product.price}
                    </span>
                    <button
                      onClick={() => {
                        setSelectedProduct(product);
                        setIsDialogOpen(true);
                      }}
                      className="inline-flex items-center space-x-1 text-vanilla-brown hover:text-vanilla-light font-medium transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900">
                  {selectedProduct.name}
                </DialogTitle>
                <DialogDescription className="text-gray-600">
                  {selectedProduct.grade} Quality Vanilla Beans
                </DialogDescription>
              </DialogHeader>
              
              <div className="mt-4">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-64 object-cover rounded-xl mb-6"
                />
                
                <p className="text-gray-700 leading-relaxed mb-6 whitespace-pre-line">
                  {selectedProduct.fullDesc}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <CheckCircle className="w-5 h-5 text-vanilla-brown mr-2" />
                      Specifications
                    </h4>
                    <ul className="space-y-2">
                      {selectedProduct.specs.map((spec, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-start">
                          <span className="w-1.5 h-1.5 bg-vanilla-brown rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Package className="w-5 h-5 text-vanilla-brown mr-2" />
                      Packaging Options
                    </h4>
                    <ul className="space-y-2">
                      {selectedProduct.packaging.map((pkg, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-start">
                          <span className="w-1.5 h-1.5 bg-vanilla-brown rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
                          {pkg}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-vanilla-cream rounded-xl p-4 mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                    <FileCheck className="w-5 h-5 text-vanilla-brown mr-2" />
                    Included Certificates
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.certificates.map((cert, idx) => (
                      <span key={idx} className="text-sm bg-white text-vanilla-brown px-3 py-1 rounded-full border border-vanilla-gold/30">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                  <a
                    href="contact.html"
                    className="inline-flex items-center justify-center space-x-2 bg-vanilla-brown hover:bg-vanilla-light text-white font-semibold px-6 py-3 rounded-full transition-colors"
                  >
                    <Mail size={18} />
                    <span>Request Quote</span>
                  </a>
                  <button
                    onClick={() => setIsDialogOpen(false)}
                    className="inline-flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-6 py-3 rounded-full transition-colors"
                  >
                    <span>Close</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Quality Assurance Section */}
      <section className="section-padding bg-vanilla-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-vanilla-brown font-medium text-sm uppercase tracking-wider">
                Quality Assurance
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
                Our Commitment to Excellence
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Every batch of vanilla beans that leaves our facility undergoes rigorous quality control 
                processes. We ensure that only the best vanilla beans reach our customers, 
                complete with all necessary documentation.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  'Laboratory testing for vanillin content',
                  'Moisture level verification',
                  'Visual and aroma inspection',
                  'Complete documentation (COA, Phytosanitary, MSDS)',
                  'Packaging integrity checks',
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-vanilla-brown flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-white rounded-2xl p-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <FileCheck className="w-5 h-5 text-vanilla-brown mr-2" />
                  Included Certificates
                </h4>
                <div className="space-y-2">
                  {[
                    'COA (Certificate of Analysis)',
                    'Phytosanitary Certificate',
                    'MSDS (Material Safety Data Sheet)',
                  ].map((cert, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="certification.jpg"
                  alt="Quality Certification"
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-vanilla-brown">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Need Custom Packaging or Bulk Orders?
          </h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            We offer customized packaging solutions and competitive pricing for bulk orders. 
            Contact us to discuss your specific requirements.
          </p>
          <a
            href="contact.html"
            className="inline-flex items-center justify-center space-x-2 bg-vanilla-gold hover:bg-vanilla-gold/90 text-vanilla-brown font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
          >
            <span>Contact Us</span>
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Products;
