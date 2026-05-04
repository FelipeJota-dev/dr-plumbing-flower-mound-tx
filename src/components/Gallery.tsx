import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Facebook, ZoomIn } from 'lucide-react';

export function Gallery() {
  const images = [
    "https://i.imgur.com/GCuY9d2.png",
    "https://i.imgur.com/3Dtxhij.png",
    "https://i.imgur.com/GCwdBKT.png",
    "https://i.imgur.com/fkMtMCU.png",
    "https://i.imgur.com/o87BMfP.png",
    "https://i.imgur.com/ZGh55Ki.png",
    "https://i.imgur.com/CfZm6pi.png",
    "https://i.imgur.com/2LW8VnG.png"
  ];

  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setCurrentIndex(index);
  const closeLightbox = () => setCurrentIndex(null);
  
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex !== null) {
      setCurrentIndex((prev) => (prev! === 0 ? images.length - 1 : prev! - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex !== null) {
      setCurrentIndex((prev) => (prev! === images.length - 1 ? 0 : prev! + 1));
    }
  };

  return (
    <section id="gallery" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-dr-red uppercase tracking-widest mb-3">Our Work</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-dr-blue">
            Recent Plumbing Projects
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-xl transition-all"
              onClick={() => openLightbox(index)}
            >
              <img
                src={src}
                alt={`D R Plumbing recent project ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-dr-blue/0 group-hover:bg-dr-blue/40 transition-colors flex items-center justify-center">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 w-10 h-10 transform scale-50 group-hover:scale-100 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href="https://www.facebook.com/DRplumbingFM/photos"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1877F2] hover:bg-[#115fc4] text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 transition-all shadow-lg hover:-translate-y-1"
          >
            <Facebook className="w-6 h-6" />
            See More Projects
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {currentIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white z-50 p-2"
            >
              <X className="w-10 h-10" />
            </button>

            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-6 text-white/70 hover:text-white z-50 p-2 bg-black/20 rounded-full hover:bg-black/40 transition-colors"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-6 text-white/70 hover:text-white z-50 p-2 bg-black/20 rounded-full hover:bg-black/40 transition-colors"
            >
              <ChevronRight className="w-10 h-10" />
            </button>

            {/* Image Container */}
            <div className="relative w-full h-full max-w-5xl max-h-[85vh] flex items-center justify-center p-4">
              <motion.img
                key={currentIndex}
                src={images[currentIndex]}
                alt={`D R Plumbing featured project ${currentIndex + 1}`}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            
            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 font-medium tracking-widest text-sm">
              {currentIndex + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
