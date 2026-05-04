import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users } from 'lucide-react';

export function SocialProofPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [viewers, setViewers] = useState(7);

  useEffect(() => {
    // Initial delay of 2 mins (120,000 ms)
    // using 120s as requested
    const initialDelay = 120000;
    const repeatDelay = 120000;
    const displayDuration = 5000;

    let hideTimeout: ReturnType<typeof setTimeout>;

    const showPopup = () => {
      // Randomize viewers slightly for realism
      setViewers(Math.floor(Math.random() * 5) + 4);
      setIsVisible(true);
      
      hideTimeout = setTimeout(() => {
        setIsVisible(false);
      }, displayDuration);
    };

    const initialTimeout = setTimeout(() => {
      showPopup();
      
      const interval = setInterval(() => {
        showPopup();
      }, repeatDelay);

      return () => clearInterval(interval);
    }, initialDelay);

    return () => {
      clearTimeout(initialTimeout);
      clearTimeout(hideTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-4 left-4 z-50 flex items-center gap-3 bg-white p-4 items-center rounded-xl shadow-lg border border-gray-100"
        >
          <div className="bg-dr-blue/10 p-2 rounded-full text-dr-blue">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-dr-black">
              {viewers} people are viewing this site right now.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
