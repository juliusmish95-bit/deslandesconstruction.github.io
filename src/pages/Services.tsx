import { Link } from 'react-router-dom';
import { Home as HomeIcon, Hammer, Fence, Building2, ArrowRight } from 'lucide-react';

export const servicesData = [
  {
    id: 'high-end-renovations',
    title: 'High-End Renovations',
    icon: HomeIcon,
    description: 'Transform your living space with our premium renovation services. From kitchens to bathrooms, we handle it all with meticulous attention to detail.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    seoKeyword: 'home renovation Cambridge ON'
  },
  {
    id: 'legal-basement-suites',
    title: 'Legal Basement Suites',
    icon: Hammer,
    description: 'Maximize your property value and rental income with a fully compliant, code-approved legal basement suite conversion.',
    image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    seoKeyword: 'legal basement suite Cambridge'
  },
  {
    id: 'deck-fence-replacement',
    title: 'Deck & Fence Replacement',
    icon: Fence,
    description: 'Enhance your outdoor living area with custom-built decks and durable fences designed to withstand Canadian weather.',
    image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    seoKeyword: 'deck builder Cambridge'
  },
  {
    id: 'commercial-construction',
    title: 'Commercial Construction',
    icon: Building2,
    description: 'Reliable and professional renovation services for small businesses and commercial spaces in the Waterloo Region.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    seoKeyword: 'commercial renovation contractor Cambridge'
  }
];

export default function Services() {
  return (
    <div>
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-display font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Expert construction and renovation services tailored to your needs in Cambridge and the Waterloo Region.
          </p>
        </div>
      </div>

      <div className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {servicesData.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.id} className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col">
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-light-bg text-primary rounded-full flex items-center justify-center">
                        <Icon size={24} />
                      </div>
                      <h2 className="text-2xl font-display font-bold">{service.title}</h2>
                    </div>
                    <p className="text-text-muted mb-8 flex-grow">
                      {service.description}
                    </p>
                    <Link 
                      to={`/services/${service.id}`}
                      className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-wider hover:text-orange-600 transition-colors"
                    >
                      View Details <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Don't see what you're looking for?</h2>
          <p className="text-lg text-gray-300 mb-8">
            We handle a wide variety of custom projects. Contact us to discuss your specific needs.
          </p>
          <Link 
            to="/contact" 
            className="bg-accent hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-sm text-lg transition-colors inline-block"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
