import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import clsx from 'clsx';

type Category = 'All' | 'Renovations' | 'Basements' | 'Decks & Fences' | 'Commercial';

const galleryData = [
  { id: 1, category: 'Renovations', title: 'Modern Kitchen Update', image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 2, category: 'Basements', title: 'Legal Suite Conversion', image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 3, category: 'Decks & Fences', title: 'Cedar Privacy Fence', image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 4, category: 'Commercial', title: 'Office Build-out', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 5, category: 'Renovations', title: 'Luxury Bathroom', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 6, category: 'Decks & Fences', title: 'Composite Deck', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 7, category: 'Basements', title: 'Basement Apartment', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 8, category: 'Commercial', title: 'Retail Space', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 9, category: 'Renovations', title: 'Open Concept Living', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
];

const categories: Category[] = ['All', 'Renovations', 'Basements', 'Decks & Fences', 'Commercial'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [lightboxImage, setLightboxImage] = useState<{url: string, title: string} | null>(null);

  const filteredGallery = activeCategory === 'All' 
    ? galleryData 
    : galleryData.filter(item => item.category === activeCategory);

  return (
    <div>
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-display font-bold mb-6">Our Work</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Browse our portfolio of completed projects across Cambridge and the Waterloo Region.
          </p>
        </div>
      </div>

      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={clsx(
                  'px-6 py-2 rounded-full font-accent uppercase tracking-wider text-sm transition-colors border',
                  activeCategory === category 
                    ? 'bg-primary text-white border-primary' 
                    : 'bg-transparent text-text-muted border-gray-300 hover:border-primary hover:text-primary'
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map(item => (
              <div 
                key={item.id} 
                className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer bg-gray-100"
                onClick={() => setLightboxImage({url: item.image, title: item.title})}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-accent font-accent uppercase tracking-wider text-sm mb-1">{item.category}</span>
                  <h3 className="text-white font-display font-bold text-xl">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4">
          <button 
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 text-white hover:text-accent transition-colors"
          >
            <X size={36} />
          </button>
          <div className="max-w-5xl w-full">
            <img 
              src={lightboxImage.url} 
              alt={lightboxImage.title} 
              className="w-full h-auto max-h-[80vh] object-contain rounded-sm"
              referrerPolicy="no-referrer"
            />
            <p className="text-white text-center mt-4 font-display text-xl">{lightboxImage.title}</p>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-20 bg-light-bg text-center border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold mb-6">Impressed? Let's Talk About Your Project</h2>
          <p className="text-lg text-text-muted mb-8">
            We bring the same level of dedication and craftsmanship to every job, big or small.
          </p>
          <Link 
            to="/contact" 
            className="bg-accent hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-sm text-lg transition-colors inline-flex items-center gap-2"
          >
            Request a Consultation <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
