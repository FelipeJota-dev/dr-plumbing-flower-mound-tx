import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function FAQ() {
  const faqs = [
    {
      question: "Do you offer 24/7 emergency plumbing services?",
      answer: "Yes, we are open 24 hours a day for any plumbing emergencies in Flower Mound, Denton County and surrounding areas. We never charge an after-hours fee, so you get the same honest pricing at 2 AM as you do at 2 PM."
    },
    {
      question: "Are your plumbers paid on commission?",
      answer: "No. Our plumbers are not commission-based. This means they will never pressure you into buying services or parts you don't actually need. We provide honest, upfront pricing so you know exactly what to expect before we begin."
    },
    {
      question: "Do you provide free estimates?",
      answer: "Yes, we offer free estimates for all our plumbing services. We believe in transparency and want you to have all the information before making a decision."
    },
    {
      question: "What areas do you serve?",
      answer: "We proudly serve Flower Mound, Denton, Lewisville, Highland Village, Carrollton, Grapevine, Roanoke, The Colony, Plano, Argyle, Lantana, and surrounding Denton County areas."
    },
    {
      question: "Do you offer any maintenance plans?",
      answer: "Yes! Our D.R. Plumbing Family Plan is $19.99/month and includes a 10% discount on services, free home inspections, priority scheduling, and comprehensive annual system checks for your peace of mind."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-dr-red uppercase tracking-widest mb-3">Questions & Answers</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-dr-blue">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-bold text-lg text-dr-black pr-4">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-dr-red transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
