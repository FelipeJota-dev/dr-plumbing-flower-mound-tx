import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export function ServiceAreas() {
  const areas = [
    "Flower Mound",
    "Denton",
    "Lewisville",
    "Highland Village",
    "Carrollton",
    "Grapevine",
    "Roanoke",
    "The Colony",
    "Plano",
    "Argyle",
    "Lantana",
    "Surrounding Denton County areas"
  ];

  return (
    <section className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-">
        <h2 className="text-sm font-bold text-dr-red uppercase tracking-widest mb-3">Service Areas</h2>
        <h3 className="text-3xl md:text-5xl font-extrabold text-dr-blue mb-12">
          Proudly Serving Denton County
        </h3>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto mb-12">
          {areas.map((area, index) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              key={index}
              className="bg-white border border-gray-200 px-6 py-3 rounded-full shadow-sm flex items-center gap-2 hover:border-dr-blue hover:shadow-md transition-all cursor-default"
            >
              <MapPin className="w-4 h-4 text-dr-red" />
              <span className="font-semibold text-gray-700">{area}</span>
            </motion.div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm inline-block max-w-2xl border border-gray-100">
          <p className="text-lg text-gray-700 font-medium mb-4">
            Don't see your area listed? Give us a call to see if we can help.
          </p>
          <a
            href="tel:+19728295137"
            className="text-dr-blue hover:text-dr-red font-bold text-xl transition-colors"
          >
            +1 972-829-5137
          </a>
        </div>
      </div>
    </section>
  );
}
