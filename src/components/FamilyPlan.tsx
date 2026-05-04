import { Check, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export function FamilyPlan() {
  const benefits = [
    "Same day service",
    "10% discount off all services",
    "No after-hours fee",
    "Free home inspection",
    "Main drain camera inspection",
    "Sewer video inspection",
    "Natural gas system safety inspection",
    "Water heater inspection",
    "Emergency shut off location and inspection",
    "Water pressure test",
    "Visual fixture inspection",
    "Sprinkler system check valve inspection",
    "Toilet dye test"
  ];

  return (
    <section id="family-plan" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-50 rounded-3xl overflow-hidden shadow-xl border border-gray-100">
          <div className="grid lg:grid-cols-2">
            
            {/* Content Side */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-8 h-8 text-dr-red" />
                <h2 className="text-sm font-bold text-dr-red uppercase tracking-widest">Membership</h2>
              </div>
              <h3 className="text-3xl md:text-5xl font-extrabold text-dr-blue mb-6 leading-tight">
                D.R. Plumbing<br />Family Plan
              </h3>
              
              <div className="mb-8">
                <span className="text-5xl font-extrabold text-dr-black">$19.99</span>
                <span className="text-gray-500 font-medium"> / month</span>
              </div>

              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Finding a plumber you trust can be tricky, but D R Plumbing makes it easy with a simple monthly plan designed to give homeowners peace of mind and priority service.
              </p>
              
              <a
                href="tel:+14699676303"
                className="bg-dr-red hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-center text-lg transition-all shadow-lg hover:-translate-y-1 inline-block w-full sm:w-auto"
              >
                Join the Family Plan
              </a>
            </div>

            {/* Checklist Side */}
            <div className="bg-dr-blue text-white p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <h4 className="text-2xl font-bold mb-8">Plan Benefits:</h4>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <Check className="w-5 h-5 text-dr-red flex-shrink-0 mt-0.5 font-bold" />
                    <span className="font-medium text-blue-50 leading-snug">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
