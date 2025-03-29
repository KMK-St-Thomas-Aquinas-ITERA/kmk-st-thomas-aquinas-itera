"use client"
import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const ButtonBringToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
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
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-[#f8e8b0] hover:bg-[#f5df8e] shadow-lg transition-all duration-300 transform hover:scale-110 focus:outline-none z-50 border-2 border-[#e6d080]"
          aria-label="Back to top"
        >
          <ArrowUp className="h-6 w-6 text-[#38754b]" />
        </button>
      )}
    </>
  );
};

export default ButtonBringToTop;
