import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div>
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-display font-bold mb-6">About Us</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Building trust and quality in the Waterloo Region for over two decades.
          </p>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold mb-6">Our Story</h2>
              <p className="text-lg text-text-muted mb-6 leading-relaxed">
                Deslandes Construction Inc. is an independent, locally-owned construction and renovation company based in Cambridge, Ontario. We pride ourselves on delivering exceptional craftsmanship and a stress-free experience for our clients.
              </p>
              <p className="text-lg text-text-muted mb-6 leading-relaxed">
                With over 20 years of combined experience across all trades, our team has the expertise to handle complex renovations, legal basement suites, custom decks, and commercial build-outs. We don't cut corners, and we stand behind every project we complete.
              </p>
              <p className="text-lg text-text-muted leading-relaxed">
                Our reputation is built on reliability, transparent pricing, and a genuine passion for transforming spaces. When you hire us, you're hiring a team that treats your property with the utmost respect.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Construction team working" 
                className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-accent text-white p-8 rounded-lg shadow-xl hidden md:block">
                <p className="font-display text-4xl font-bold mb-1">20+</p>
                <p className="font-accent uppercase tracking-wider text-sm">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Our Core Values</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <CheckCircle2 className="text-accent mb-4" size={32} />
              <h3 className="text-xl font-display font-bold mb-3">Punctuality</h3>
              <p className="text-text-muted">We show up when we say we will. Your time is valuable, and we respect your schedule.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <CheckCircle2 className="text-accent mb-4" size={32} />
              <h3 className="text-xl font-display font-bold mb-3">Detail-Oriented</h3>
              <p className="text-text-muted">From the initial framing to the final coat of paint, we obsess over the small details that make a big difference.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <CheckCircle2 className="text-accent mb-4" size={32} />
              <h3 className="text-xl font-display font-bold mb-3">100% Satisfaction</h3>
              <p className="text-text-muted">We aren't finished until you are completely thrilled with the result. Our 5-star reviews reflect this commitment.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <CheckCircle2 className="text-accent mb-4" size={32} />
              <h3 className="text-xl font-display font-bold mb-3">Transparent Pricing</h3>
              <p className="text-text-muted">No hidden fees or surprise charges. We provide clear, detailed quotes before any work begins.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold mb-6">Our Service Area</h2>
          <p className="text-lg text-text-muted mb-12 max-w-2xl mx-auto">
            Proudly serving homeowners and businesses in Cambridge, Kitchener, Waterloo, and the surrounding Ontario region.
          </p>
          <div className="w-full h-[400px] bg-gray-200 rounded-lg overflow-hidden shadow-inner">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d92780.0892070381!2d-80.39572970420799!3d43.38612739345266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882c77a3364f9f7b%3A0x6b6330058b688c01!2sCambridge%2C%20ON!5e0!3m2!1sen!2sca!4v1709665432109!5m2!1sen!2sca" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Service Area Map"
            ></iframe>
          </div>
        </div>
      </div>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold mb-8">Let's Build Something Together</h2>
          <Link 
            to="/contact" 
            className="bg-accent hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-sm text-lg transition-colors inline-flex items-center gap-2"
          >
            Get a Free Quote <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
