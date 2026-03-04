import { Star } from 'lucide-react';

const reviewsData = [
  {
    id: 1,
    name: 'Ron Rigby',
    date: '2 months ago',
    text: 'His work is beautiful. He was punctual, professional, and extremely detail-oriented. We hired Dean to finish our basement and the results exceeded our expectations. He kept the workspace clean and communicated with us every step of the way.',
    rating: 5
  },
  {
    id: 2,
    name: 'Sundar M.',
    date: '4 months ago',
    text: 'The drywall repairs were done so well that you couldn\'t tell they were ever there. Dean was very responsive to my initial inquiry and provided a fair quote. The work was completed on schedule. Highly recommend!',
    rating: 5
  },
  {
    id: 3,
    name: 'Ferdinand del Mundo',
    date: '6 months ago',
    text: 'Dean came over, reviewed the job requirements, determined next steps, and executed flawlessly. It\'s hard to find contractors who actually do what they say they are going to do. Deslandes Construction is the exception.',
    rating: 5
  },
  {
    id: 4,
    name: 'Sarah Jenkins',
    date: '8 months ago',
    text: 'We had our old deck torn down and a new composite deck built. The craftsmanship is outstanding. Dean helped us choose the right materials for our budget and the finished product is exactly what we wanted.',
    rating: 5
  },
  {
    id: 5,
    name: 'Mike T.',
    date: '1 year ago',
    text: 'Excellent work on our bathroom renovation. They handled everything from the demolition to the final tile work. Very respectful of our home during the process.',
    rating: 5
  },
  {
    id: 6,
    name: 'Jennifer L.',
    date: '1 year ago',
    text: 'Professional, courteous, and highly skilled. We\'ve used Deslandes for multiple projects around our house now and have never been disappointed.',
    rating: 5
  },
  {
    id: 7,
    name: 'David W.',
    date: '1.5 years ago',
    text: 'Great communication and fair pricing. The quality of the finish carpentry in our living room is top notch.',
    rating: 5
  },
  {
    id: 8,
    name: 'Amanda C.',
    date: '2 years ago',
    text: 'Dean and his team converted our basement into a legal rental unit. They handled all the permits and inspections smoothly. The unit looks fantastic and we had it rented out immediately.',
    rating: 5
  }
];

export default function Reviews() {
  return (
    <div>
      <div className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-display font-bold mb-6">Client Testimonials</h1>
          <div className="flex justify-center items-center gap-2 text-yellow-400 mb-4">
            <Star fill="currentColor" size={32} />
            <Star fill="currentColor" size={32} />
            <Star fill="currentColor" size={32} />
            <Star fill="currentColor" size={32} />
            <Star fill="currentColor" size={32} />
          </div>
          <p className="text-2xl font-display font-bold mb-2">5.0 Rating</p>
          <p className="text-gray-300 font-accent tracking-wider uppercase">Based on 8 Google Reviews</p>
        </div>
      </div>

      <div className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviewsData.map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex flex-col h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-display font-bold text-xl">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{review.name}</h3>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                </div>
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} fill="currentColor" size={16} />
                  ))}
                </div>
                <p className="text-text-muted leading-relaxed flex-grow italic">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <a 
              href="https://google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-3 px-8 rounded-sm transition-colors"
            >
              Leave a Review on Google
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
