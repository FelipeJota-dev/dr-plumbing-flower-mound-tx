import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-dr-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-dr-red uppercase tracking-widest mb-3">Get in Touch</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white">
            Contact D R Plumbing
          </h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-dr-red/20 p-3 rounded-full text-dr-red mt-1">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Phone</h4>
                  <p className="text-gray-400 mb-2">Primary / WhatsApp & Emergency</p>
                  <a href="tel:+19728295137" className="text-2xl font-bold text-white hover:text-dr-red transition-colors block mb-2">
                    +1 972-829-5137
                  </a>
                  <p className="text-gray-400 mb-1">Secondary</p>
                  <a href="tel:+14699676303" className="text-xl font-bold text-white hover:text-dr-red transition-colors block">
                    +1 469-967-6303
                  </a>
                </div>
              </div>

              <hr className="border-white/10 my-6" />

              <div className="flex items-start gap-4 mb-6">
                <div className="bg-dr-blue/20 p-3 rounded-full text-blue-400 mt-1">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Email</h4>
                  <a href="mailto:admin@dr-plumbing.com" className="text-lg font-medium text-gray-300 hover:text-white transition-colors">
                    admin@dr-plumbing.com
                  </a>
                </div>
              </div>
              
              <hr className="border-white/10 my-6" />

              <div className="flex items-start gap-4 mb-6">
                <div className="bg-white/10 p-3 rounded-full text-white mt-1">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Address</h4>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    3535 Firewheel Dr<br />
                    Flower Mound, TX 75028<br />
                    United States
                  </p>
                </div>
              </div>

              <hr className="border-white/10 my-6" />

              <div className="flex items-start gap-4">
                <div className="bg-yellow-500/20 p-3 rounded-full text-yellow-500 mt-1">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Hours</h4>
                  <p className="text-lg text-gray-300 mb-2">
                    Monday – Friday | 7:00 AM – 5:00 PM
                  </p>
                  <div className="bg-white/10 inline-block px-4 py-2 rounded-lg">
                    <p className="text-dr-red font-bold flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Emergency Services: Available 24/7
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="h-[600px] w-full rounded-2xl overflow-hidden bg-gray-800 border border-white/10 shadow-2xl relative"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1s0x864c2ca3bc045ee7%3A0xe7646cd68f86f7b9!2s3535%20Firewheel%20Dr%2C%20Flower%20Mound%2C%20TX%2075028!5e0!3m2!1sen!2sus!4v1715012345678!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="D R Plumbing Location Map"
              className="absolute inset-0"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
