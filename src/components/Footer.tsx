import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Logo & About */}
          <div>
            <div className="bg-white p-3 rounded-xl inline-block mb-6 shadow-sm">
              <img 
                src="https://i.imgur.com/I9w4xFo.png" 
                alt="D R Plumbing Logo" 
                className="h-12 md:h-16 w-auto object-contain"
              />
            </div>
            <p className="mb-6 leading-relaxed">
              D R Plumbing delivers honest, reliable plumbing repairs, installations, and emergency plumbing across Denton County and surrounding areas.
            </p>
            <div className="flex items-center gap-2 text-white font-semibold">
              <ShieldCheck className="w-5 h-5 text-dr-red" />
              <span>License #M-41269</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#family-plan" className="hover:text-white transition-colors">Family Plan</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Project Gallery</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Customer Reviews</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Service Areas</h4>
            <ul className="space-y-3">
              <li>Flower Mound</li>
              <li>Denton</li>
              <li>Lewisville</li>
              <li>Highland Village</li>
              <li>Carrollton & Grapevine</li>
              <li>Surrounding Denton County</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+19728295137" className="text-2xl font-bold text-white hover:text-dr-red transition-colors">
                  +1 972-829-5137
                </a>
                <p className="text-sm mt-1">Primary / Emergency 24/7</p>
              </li>
              <li>
                <a href="tel:+14699676303" className="block text-white hover:text-dr-red transition-colors">
                  +1 469-967-6303
                </a>
                <p className="text-sm mt-1">Secondary</p>
              </li>
              <li className="pt-2">
                <a href="mailto:admin@dr-plumbing.com" className="hover:text-white transition-colors">
                  admin@dr-plumbing.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} D R Plumbing. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
