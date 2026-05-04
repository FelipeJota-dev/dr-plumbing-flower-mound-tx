import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
              <img
                src="https://i.imgur.com/LPbpd7C.jpeg"
                alt="Joshua Miller, Owner and Master Plumber of D R Plumbing"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white text-center md:text-left">
                <p className="font-bold text-xl">Joshua Miller</p>
                <p className="text-gray-200">Responsible Master Plumber</p>
                <p className="text-sm opacity-80 uppercase tracking-widest mt-1">License #M-41269</p>
              </div>
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 lg:bottom-12 lg:-right-12 bg-dr-red text-white p-6 rounded-2xl shadow-xl max-w-xs transform rotate-3">
              <p className="text-4xl font-extrabold block mb-1">2015</p>
              <p className="font-semibold text-sm leading-tight">Established & Serving<br/>Denton County</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-sm font-bold text-dr-red uppercase tracking-widest mb-3">About D R Plumbing</h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-dr-blue mb-6 leading-tight">
              "Hey Neighbor, We Do Right. Not Upsell."
            </h3>
            
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed mb-8">
              <p>
                D R Plumbing was established in 2015 with one simple goal: to provide honest, reliable plumbing exactly when you need it. We built this business around fair pricing and doing the job right the first time, without the high-pressure sales tactics.
              </p>
              <p>
                Every home we visit, we treat like our own. Our focus is on solving your plumbing problem quickly and efficiently so you can get back to your life.
              </p>
            </div>

            <div className="space-y-4 mb-10">
              {[
                "No Commission Plumbers – We never sell you things you don't need.",
                "The Boss Still Runs Calls – Joshua is actively out in the field.",
                "Upfront Pricing – You know the exact cost before we start.",
                "100% Satisfaction Guaranteed – We stand behind our work."
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-dr-red flex-shrink-0 mt-0.5" />
                  <span className="text-dr-black font-semibold">{item}</span>
                </div>
              ))}
            </div>
            
            <div>
              <img src="https://i.imgur.com/I9w4xFo.png" alt="D R Plumbing Logo" className="h-12 grayscale opacity-50" />
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
