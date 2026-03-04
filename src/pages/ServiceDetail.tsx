import { useParams, Link, Navigate } from 'react-router-dom';
import { servicesData } from './Services';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const serviceDetails: Record<string, {
  headline: string;
  includes: string[];
  whyUs: string;
  photos: string[];
}> = {
  'high-end-renovations': {
    headline: 'High-End Home Renovations in Cambridge, ON',
    includes: [
      'Complete kitchen remodeling and modernization',
      'Luxury bathroom renovations and expansions',
      'Open-concept living space transformations',
      'Custom cabinetry and millwork installation',
      'Premium flooring installation (hardwood, tile, etc.)'
    ],
    whyUs: 'We bring a meticulous eye for detail to every renovation. Our team ensures that your new space not only looks stunning but is built with the highest quality materials and craftsmanship to last a lifetime.',
    photos: [
      'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  'legal-basement-suites': {
    headline: 'Legal Basement Suite Conversions in Cambridge, ON',
    includes: [
      'Full building code compliance and permit acquisition',
      'Egress window installation and safety upgrades',
      'Soundproofing and fire separation',
      'Separate entrance construction',
      'Complete plumbing and electrical rough-ins and finishing'
    ],
    whyUs: 'Navigating the red tape of legal basement suites can be daunting. We handle the entire process from permits to final inspection, ensuring your investment is safe, legal, and highly profitable.',
    photos: [
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  'deck-fence-replacement': {
    headline: 'Custom Deck & Fence Builders in Waterloo Region',
    includes: [
      'Custom wood and composite deck design and build',
      'Privacy fence installation and replacement',
      'Pergolas, gazebos, and outdoor structures',
      'Deck repair, resurfacing, and structural reinforcement',
      'Post hole digging and concrete footings'
    ],
    whyUs: 'Outdoor structures need to withstand harsh Canadian winters. We use premium materials and proper structural techniques so your deck or fence remains beautiful and sturdy for years to come.',
    photos: [
      'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  'commercial-construction': {
    headline: 'Commercial Renovation Contractor in Cambridge',
    includes: [
      'Office space remodeling and build-outs',
      'Retail store renovations and updates',
      'Restaurant and hospitality modifications',
      'Accessibility upgrades (AODA compliance)',
      'Commercial flooring, drywall, and painting'
    ],
    whyUs: 'We understand that time is money in business. We work efficiently and professionally to minimize downtime, delivering a polished commercial space that reflects your brand\'s quality.',
    photos: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  }
};

export default function ServiceDetail() {
  const { serviceId } = useParams<{ serviceId: string }>();
  
  const baseService = servicesData.find(s => s.id === serviceId);
  const details = serviceId ? serviceDetails[serviceId] : null;

  if (!baseService || !details) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div>
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={baseService.image} 
            alt={baseService.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
            {details.headline}
          </h1>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-display font-bold mb-6">What's Included</h2>
              <ul className="space-y-4 mb-12">
                {details.includes.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="text-accent mt-1 mr-3 flex-shrink-0" size={20} />
                    <span className="text-lg text-text-muted">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-3xl font-display font-bold mb-6">Why Deslandes?</h2>
              <p className="text-lg text-text-muted leading-relaxed mb-8">
                {details.whyUs}
              </p>
              
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-sm text-lg transition-colors"
              >
                Book a Free Consultation
              </Link>
            </div>

            <div>
              <div className="grid grid-cols-1 gap-6">
                {details.photos.map((photo, index) => (
                  <img 
                    key={index}
                    src={photo} 
                    alt={`${baseService.title} example ${index + 1}`}
                    className="w-full h-64 object-cover rounded-lg shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom CTA */}
      <section className="py-16 bg-light-bg text-center border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold mb-6">Ready to discuss your {baseService.title.toLowerCase()} project?</h2>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 text-primary font-bold text-lg hover:text-accent transition-colors border-b-2 border-primary hover:border-accent pb-1"
          >
            Get in touch with us today <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
