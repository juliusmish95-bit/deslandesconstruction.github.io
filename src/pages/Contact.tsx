import React, { useState } from 'react';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend or service like Formspree
    setIsSubmitted(true);
  };

  return (
    <div>
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-display font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to start your project? Request a free, no-obligation consultation today.
          </p>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-display font-bold mb-8">Request a Free Consultation</h2>
              
              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 text-green-800 p-8 rounded-lg text-center">
                  <h3 className="text-2xl font-display font-bold mb-4">Thank You!</h3>
                  <p>Your request has been received. We typically respond within a few hours to schedule your consultation.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-primary font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Name *</label>
                      <input 
                        type="text" 
                        id="name" 
                        required 
                        className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Phone *</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        required 
                        className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="service" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Service Interested In</label>
                    <select 
                      id="service" 
                      className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-white"
                    >
                      <option value="">Select a service...</option>
                      <option value="renovation">High-End Renovation</option>
                      <option value="basement">Legal Basement Suite</option>
                      <option value="deck-fence">Deck & Fence</option>
                      <option value="commercial">Commercial Construction</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="method" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Preferred Contact Method</label>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="method" value="call" defaultChecked className="accent-primary" />
                        <span>Call</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="method" value="text" className="accent-primary" />
                        <span>Text</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="method" value="email" className="accent-primary" />
                        <span>Email</span>
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="description" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Project Description</label>
                    <textarea 
                      id="description" 
                      rows={5}
                      className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                      placeholder="Tell us a bit about what you're looking to build or renovate..."
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="w-full bg-accent hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-sm text-lg transition-colors"
                  >
                    Submit — Request Free Consultation
                  </button>
                  <p className="text-sm text-gray-500 text-center italic">We typically respond within a few hours.</p>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="bg-light-bg p-8 md:p-12 rounded-lg">
              <h2 className="text-3xl font-display font-bold mb-8">Get In Touch</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-accent shadow-sm mr-6 flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Phone</h3>
                    <a href="tel:2266006287" className="text-xl text-text-muted hover:text-primary transition-colors">
                      (226) 600-6287
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-accent shadow-sm mr-6 flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email</h3>
                    <a href="mailto:info@deslandesconstruction.ca" className="text-xl text-text-muted hover:text-primary transition-colors">
                      info@deslandesconstruction.ca
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-accent shadow-sm mr-6 flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Location</h3>
                    <p className="text-lg text-text-muted">
                      358 Sekura St<br />
                      Cambridge, ON N1R 7W3
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-accent shadow-sm mr-6 flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Hours</h3>
                    <p className="text-lg text-text-muted">
                      Monday - Friday: 8:00 AM - 9:00 PM<br />
                      Saturday: 9:00 AM - 5:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden shadow-inner">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2898.349666073356!2d-80.30154942340578!3d43.41160356801931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882c7634f19b2169%3A0x88f729221155998!2s358%20Sekura%20St%2C%20Cambridge%2C%20ON%20N1R%207W3!5e0!3m2!1sen!2sca!4v1709665800000!5m2!1sen!2sca" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location Map"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
