import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Clock, ThumbsUp, Home as HomeIcon, Hammer, Fence, Building2 } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="High-end home renovation" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
              Cambridge's Trusted Construction & Renovation Experts
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-gray-200">
              20+ Years of Craftsmanship. 100% Client Satisfaction. Free Consultations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a 
                href="tel:2266006287" 
                className="bg-accent hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-sm text-center text-lg transition-colors flex items-center justify-center gap-2"
              >
                📞 Call (226) 600-6287
              </a>
              <Link 
                to="/contact" 
                className="border-2 border-white hover:bg-white hover:text-primary text-white font-bold py-4 px-8 rounded-sm text-center text-lg transition-colors"
              >
                Get a Free Quote
              </Link>
            </div>
            
            <div className="flex flex-wrap gap-6 text-sm font-accent tracking-wider uppercase opacity-90">
              <div className="flex items-center gap-2">
                <Star className="text-yellow-400" size={16} fill="currentColor" />
                5.0 Google Rating
              </div>
              <div className="flex items-center gap-2">
                <Clock className="text-accent" size={16} />
                20+ Years Experience
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-accent" size={16} />
                Licensed & Insured
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Strip */}
      <section className="bg-white py-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Link to="/services/high-end-renovations" className="group flex flex-col items-center text-center p-6 rounded-lg hover:bg-light-bg transition-colors">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <HomeIcon size={32} />
              </div>
              <h3 className="font-display font-bold text-xl mb-2">High-End Renovations</h3>
              <span className="text-accent font-bold text-sm uppercase tracking-wider group-hover:underline">Learn More</span>
            </Link>
            
            <Link to="/services/legal-basement-suites" className="group flex flex-col items-center text-center p-6 rounded-lg hover:bg-light-bg transition-colors">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <Hammer size={32} />
              </div>
              <h3 className="font-display font-bold text-xl mb-2">Legal Basement Suites</h3>
              <span className="text-accent font-bold text-sm uppercase tracking-wider group-hover:underline">Learn More</span>
            </Link>
            
            <Link to="/services/deck-fence-replacement" className="group flex flex-col items-center text-center p-6 rounded-lg hover:bg-light-bg transition-colors">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <Fence size={32} />
              </div>
              <h3 className="font-display font-bold text-xl mb-2">Deck & Fence</h3>
              <span className="text-accent font-bold text-sm uppercase tracking-wider group-hover:underline">Learn More</span>
            </Link>
            
            <Link to="/services/commercial-construction" className="group flex flex-col items-center text-center p-6 rounded-lg hover:bg-light-bg transition-colors">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                <Building2 size={32} />
              </div>
              <h3 className="font-display font-bold text-xl mb-2">Commercial</h3>
              <span className="text-accent font-bold text-sm uppercase tracking-wider group-hover:underline">Learn More</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Why Choose Deslandes</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 mx-auto bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-6">
                <Star size={32} fill="currentColor" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">5-Star Rated</h3>
              <p className="text-text-muted">
                Consistently praised by Cambridge homeowners for our punctuality, professionalism, and extreme attention to detail.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 mx-auto bg-blue-100 text-primary rounded-full flex items-center justify-center mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">20+ Years Experience</h3>
              <p className="text-text-muted">
                Combined craftsmanship across all trades. We bring decades of hands-on experience to ensure your project is built to last.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 mx-auto bg-orange-100 text-accent rounded-full flex items-center justify-center mb-6">
                <ThumbsUp size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Free Consultations</h3>
              <p className="text-text-muted">
                No pressure. Just honest advice. We'll review your job requirements, determine next steps, and provide a transparent quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Recent Renovation Project" 
                className="rounded-lg shadow-md w-full h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
              <p className="text-sm text-text-muted mt-4 italic font-accent tracking-wide uppercase">
                Recent Project — High-End Renovation in Cambridge, ON
              </p>
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-4xl font-display font-bold mb-6">Craftsmanship You Can See</h2>
              <p className="text-lg text-text-muted mb-8">
                We don't just build; we craft. Every project we undertake in the Waterloo Region is executed with precision, using quality materials and proven techniques. Our portfolio speaks for itself.
              </p>
              <Link 
                to="/work" 
                className="inline-flex items-center gap-2 text-primary font-bold text-lg hover:text-accent transition-colors border-b-2 border-primary hover:border-accent pb-1"
              >
                See More of Our Work <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">What Our Clients Say</h2>
            <div className="flex justify-center items-center gap-1 text-yellow-400 mb-4">
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
            </div>
            <p className="text-gray-300 font-accent tracking-wider uppercase">5.0 Rating on Google</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <div className="flex text-yellow-400 mb-4">
                <Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} />
              </div>
              <p className="text-lg italic mb-6 leading-relaxed">
                "His work is beautiful. He was punctual, professional, and extremely detail-oriented."
              </p>
              <p className="font-bold font-accent tracking-wider uppercase">— Ron Rigby, Cambridge</p>
            </div>
            
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <div className="flex text-yellow-400 mb-4">
                <Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} />
              </div>
              <p className="text-lg italic mb-6 leading-relaxed">
                "The drywall repairs were done so well that you couldn't tell they were ever there."
              </p>
              <p className="font-bold font-accent tracking-wider uppercase">— Sundar M.</p>
            </div>
            
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <div className="flex text-yellow-400 mb-4">
                <Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} />
              </div>
              <p className="text-lg italic mb-6 leading-relaxed">
                "Dean came over, reviewed the job requirements, determined next steps..."
              </p>
              <p className="font-bold font-accent tracking-wider uppercase">— Ferdinand del Mundo</p>
            </div>
          </div>
          
          <div className="text-center">
            <Link 
              to="/reviews" 
              className="inline-flex items-center gap-2 text-white font-bold text-lg hover:text-accent transition-colors"
            >
              Read All Reviews on Google <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-light-bg text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-text-muted mb-10">
            We offer free consultations — no obligation, no pressure. Let's discuss how we can bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/contact" 
              className="bg-accent hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-sm text-lg transition-colors"
            >
              Book Your Free Consultation
            </Link>
            <a 
              href="tel:2266006287" 
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-4 px-8 rounded-sm text-lg transition-colors"
            >
              Call (226) 600-6287
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
