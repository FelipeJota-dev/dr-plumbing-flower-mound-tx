import { motion } from 'motion/react';
import { 
  Wrench, 
  Droplets,
  Search,
  ClipboardCheck,
  Flame,
  Bath,
  Droplet,
  Umbrella, // using umbrella for toilet placeholder or we find another
  Trash2,
  Waves,
  Zap,
  Activity,
  Filter,
  Box,
  ArrowDownToLine,
  PenTool
} from 'lucide-react';

export function Services() {
  const services = [
    { name: "Plumbing Installation and Repair", icon: Wrench },
    { name: "Water Heater Repair and Replacement", icon: Droplets },
    { name: "Slab Leak Detection", icon: Search },
    { name: "Plumbing Inspections", icon: ClipboardCheck },
    { name: "Tankless Water Heaters", icon: Flame },
    { name: "Bathtub/Shower Installation and Repair", icon: Bath },
    { name: "Faucet Installation and Repair", icon: Droplet },
    { name: "Toilet Installation and Repair", icon: Box }, // Generic box to represent it if no toilet icon
    { name: "Garbage Disposal Installation and Repair", icon: Trash2 },
    { name: "Drain Cleaning and Stoppages", icon: Waves },
    { name: "Gas Line Services", icon: Zap },
    { name: "Sewer Services", icon: Activity },
    { name: "Water Filter Services", icon: Filter },
    { name: "Septic Tank Services", icon: Box },
    { name: "Sump Pump Services", icon: ArrowDownToLine },
    { name: "Hosebib Repair and Replacement", icon: PenTool },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-dr-red uppercase tracking-widest mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-dr-blue mb-6">
            Comprehensive Plumbing Services
          </h3>
          <p className="text-lg text-gray-600">
            From minor faucet repairs to full-scale sewer line replacements and emergency slab leak detection, our expert team is equipped to handle it all safely and correctly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 transition-all group flex flex-col items-center text-center hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-dr-blue/5 group-hover:bg-dr-red group-hover:text-white text-dr-blue rounded-full flex items-center justify-center mb-4 transition-colors">
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-dr-black group-hover:text-dr-blue transition-colors text-lg leading-tight">
                  {service.name}
                </h4>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a
            href="tel:+19728295137"
            className="inline-flex bg-dr-red hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg items-center gap-2 transition-all shadow-lg hover:-translate-y-1"
          >
            Schedule Service Today
          </a>
        </div>
      </div>
    </section>
  );
}
