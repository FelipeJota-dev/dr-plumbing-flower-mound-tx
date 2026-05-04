import { Phone, CalendarCheck, Star, ShieldCheck, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-gray-50 overflow-hidden">
      <div className="absolute inset-0 z-0 flex justify-end">
        <div className="w-full lg:w-[65%] h-full relative">
          <img
            src="https://images.unsplash.com/photo-1607472586893-edb57cb31328?q=80&w=2070&auto=format&fit=crop"
            alt="Professional plumber working on a modern sink"
            className="w-full h-full object-cover object-center lg:object-right"
          />
          {/* Overlay to ensure readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-50 via-gray-50/90 to-transparent lg:via-gray-50/60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-transparent to-transparent lg:hidden"></div>
          <div className="absolute inset-0 bg-white/20 lg:hidden"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap gap-2 mb-6">
              <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full shadow-sm text-sm font-semibold text-dr-black border border-gray-100">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span>4.8 Stars on Google (179 Reviews)</span>
              </div>
              <div className="flex items-center gap-1 bg-red-50 text-dr-red px-3 py-1.5 rounded-full shadow-sm text-sm font-bold border border-red-100">
                <Clock className="w-4 h-4" />
                <span>Open 24 Hours</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-dr-black leading-tight tracking-tight mb-6">
              Trusted 24/7 Plumbing Services in <br className="hidden lg:block"/>
              <span className="text-dr-blue">Flower Mound, TX</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-700 mb-8 leading-relaxed max-w-xl">
              D R Plumbing delivers honest, reliable plumbing repairs, installations, water heater services, slab leak detection, drain cleaning, and emergency plumbing across Denton County and surrounding areas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="tel:+19728295137"
                className="bg-dr-red hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:-translate-y-1"
              >
                <Phone className="w-6 h-6 fill-current" />
                Call Now
              </a>
              <a
                href="#contact"
                className="bg-white hover:bg-gray-50 text-dr-blue border-2 border-dr-blue px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all hover:-translate-y-1"
              >
                <CalendarCheck className="w-6 h-6" />
                Get a Free Estimate
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:gap-6 text-sm font-medium text-dr-black">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-dr-blue" />
                <span>Licensed Master Plumber</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-dr-blue" />
                <span>Free Estimates</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-dr-blue" />
                <span>No After-Hours Charges</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-dr-blue" />
                <span>Upfront Pricing</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
