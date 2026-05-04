import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

export function Reviews() {
  const reviews = [
    {
      name: "Local Customer",
      date: "2 months ago",
      text: "Joshua and his team were lifesavers. We had a pipe burst at 2 AM, and they were here within the hour. No crazy after-hours fees, just honest, fast work. Highly recommend to anyone in Flower Mound."
    },
    {
      name: "Local Customer",
      date: "4 months ago",
      text: "It is so hard to find a trustworthy plumber who won't try to upsell you. D R Plumbing gave us an upfront estimate for our water heater replacement and the final bill matched it exactly. True professionals."
    },
    {
      name: "Local Customer",
      date: "5 months ago",
      text: "Called them for a suspected slab leak. They were meticulous, found the leak, and explained all our options clearly without any pressure. You can easily tell they care about their local community."
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
          <div className="md:w-1/3 text-center md:text-left">
            <h2 className="text-sm font-bold text-dr-red uppercase tracking-widest mb-3">Customer Feedback</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-dr-blue mb-4">
              Trusted by Your Neighbors
            </h3>
            
            <div className="flex items-center justify-center md:justify-start gap-4 mt-6">
              <div className="text-5xl font-extrabold text-dr-black">4.8</div>
              <div>
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-yellow-400 fill-current'}`} />
                  ))}
                </div>
                <div className="text-gray-600 font-medium">Based on 179 Reviews</div>
              </div>
            </div>
            
            <div className="mt-8">
              <a 
                href="https://www.google.com/search?q=D+R+Plumbing+Flower+Mound+TX" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-dr-blue font-bold hover:text-dr-red transition-colors inline-block pb-1 border-b-2 border-dr-blue hover:border-dr-red"
              >
                Read more on Google
              </a>
            </div>
          </div>

          <div className="md:w-2/3 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative"
              >
                <div className="absolute top-6 right-6 text-gray-100">
                  <Quote className="w-12 h-12 rotate-180" />
                </div>
                <div className="flex gap-1 mb-4 relative z-10">
                  {[1, 2, 3, 4, 5].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 relative z-10 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="relative z-10">
                  <p className="font-bold text-dr-black font-sans">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
