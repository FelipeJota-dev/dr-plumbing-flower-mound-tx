import { ShieldCheck, UserCheck, Calculator, Clock, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export function WhyChooseUs() {
  const reasons = [
    {
      title: "No Commission Plumbers",
      desc: "Our technicians aren't salesmen. We advise you honestly without pushing unnecessary services.",
      icon: UserCheck
    },
    {
      title: "The Boss Still Runs Calls",
      desc: "Owner Joshua Miller is out in the field, ensuring quality standards are always met.",
      icon: ShieldCheck
    },
    {
      title: "Free Estimates & Upfront Pricing",
      desc: "You will know exactly what a job costs before we start. No hidden fees or surprises.",
      icon: Calculator
    },
    {
      title: "24/7 Service & No After-Hours Charges",
      desc: "Plumbing emergencies don't wait for business hours. We're here 24/7 and we never charge extra for night or weekend calls.",
      icon: Clock
    },
    {
      title: "Licensed Master Plumber",
      desc: "M-41269. We are fully licensed, insured, and certified for your total peace of mind.",
      icon: ShieldCheck
    },
    {
      title: "Local Denton County Experts",
      desc: "We live and work here. We understand local building codes and common neighborhood plumbing issues.",
      icon: MapPin
    }
  ];

  return (
    <section className="py-24 bg-dr-blue text-white relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
        <svg width="400" height="400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-dr-red uppercase tracking-widest mb-3">The D R Difference</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6">
            Why Choose D R Plumbing
          </h3>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            When you call us, you're getting straight answers, honest prices, and plumbing done correctly. We don't settle for less, and neither should you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 p-8 rounded-2xl hover:bg-white/15 transition-colors"
              >
                <Icon className="w-10 h-10 text-dr-red mb-5" />
                <h4 className="text-xl font-bold mb-3">{reason.title}</h4>
                <p className="text-blue-100 leading-relaxed">{reason.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
