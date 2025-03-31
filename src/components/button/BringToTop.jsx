"use client"
import { useState, useEffect } from 'react';
import { ArrowUp, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ButtonBringToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Show button when page is scrolled down and calculate scroll progress
  useEffect(() => {
    const toggleVisibility = () => {
      // Get total document height
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.pageYOffset / totalHeight) * 100;
      
      setScrollProgress(currentProgress);
      
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2"
        >
          {/* Tooltip */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white px-3 py-1 rounded-full text-xs font-medium shadow-md text-gray-700 mb-1 hidden md:block"
          >
            Kembali ke atas
          </motion.div>
          
          {/* Button with progress indicator */}
          <div className="relative">
            {/* Circular progress indicator */}
            <svg className="w-14 h-14 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -rotate-90">
              <circle
                cx="28"
                cy="28"
                r="24"
                fill="none"
                stroke="#e6d080"
                strokeWidth="2"
                className="opacity-30"
              />
              <circle
                cx="28"
                cy="28"
                r="24"
                fill="none"
                stroke="#FC696D"
                strokeWidth="3"
                strokeDasharray={`${2 * Math.PI * 24}`}
                strokeDashoffset={`${2 * Math.PI * 24 * (1 - scrollProgress / 100)}`}
                strokeLinecap="round"
                className="drop-shadow-md"
              />
            </svg>
            
            {/* Main button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#f8e8b0] to-[#f5df8e] shadow-lg focus:outline-none z-10 border-2 border-[#e6d080] hover:shadow-xl group"
              aria-label="Back to top"
            >
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <ChevronUp className="h-5 w-5 text-[#38754b] group-hover:text-[#276035] transition-colors" />
              </motion.div>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ButtonBringToTop;
