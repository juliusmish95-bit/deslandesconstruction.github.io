import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="font-display font-bold text-2xl tracking-wider block mb-4">
              DESLANDES <span className="text-accent">CONSTRUCTION</span>
            </Link>
            <p className="text-gray-400 mb-6">
              Cambridge's trusted construction and renovation experts. 20+ years of craftsmanship and 100% client satisfaction.
            </p>
            <div className="flex items-center text-yellow-400 font-bold">
              <Star fill="currentColor" size={18} className="mr-1" />
              <Star fill="currentColor" size={18} className="mr-1" />
              <Star fill="currentColor" size={18} className="mr-1" />
              <Star fill="currentColor" size={18} className="mr-1" />
              <Star fill="currentColor" size={18} className="mr-2" />
              <span>5.0 on Google</span>
            </div>
          </div>

          <div>
            <h3 className="font-accent text-xl uppercase tracking-wider mb-6 text-accent">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/work" className="text-gray-300 hover:text-white transition-colors">Our Work</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/reviews" className="text-gray-300 hover:text-white transition-colors">Reviews</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-accent text-xl uppercase tracking-wider mb-6 text-accent">Services</h3>
            <ul className="space-y-3">
              <li><Link to="/services/high-end-renovations" className="text-gray-300 hover:text-white transition-colors">High-End Renovations</Link></li>
              <li><Link to="/services/legal-basement-suites" className="text-gray-300 hover:text-white transition-colors">Legal Basement Suites</Link></li>
              <li><Link to="/services/deck-fence-replacement" className="text-gray-300 hover:text-white transition-colors">Deck & Fence Replacement</Link></li>
              <li><Link to="/services/commercial-construction" className="text-gray-300 hover:text-white transition-colors">Commercial Construction</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-accent text-xl uppercase tracking-wider mb-6 text-accent">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="text-accent mt-1 mr-3 flex-shrink-0" size={20} />
                <a href="tel:2266006287" className="text-gray-300 hover:text-white transition-colors text-lg">
                  (226) 600-6287
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="text-accent mt-1 mr-3 flex-shrink-0" size={20} />
                <span className="text-gray-300">
                  358 Sekura St<br />
                  Cambridge, ON N1R 7W3
                </span>
              </li>
              <li className="flex items-start">
                <Clock className="text-accent mt-1 mr-3 flex-shrink-0" size={20} />
                <span className="text-gray-300">
                  Open until 9 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Deslandes Construction Inc. All rights reserved.
          </p>
          <div className="text-gray-500 text-sm">
            Licensed & Insured
          </div>
        </div>
      </div>
    </footer>
  );
}
