"use client";

import { useState, useEffect, useRef } from 'react';
import { ArrowUp, ChevronUp } from 'lucide-react';
import anime from 'animejs/lib/anime.es.js';

const ButtonBringToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  // Refs untuk animasi
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const chevronRef = useRef(null);
  
  // Animasi untuk floating chevron
  useEffect(() => {
    let floatingAnimation = null;
    
    if (isVisible && chevronRef.current) {
      floatingAnimation = anime({
        targets: chevronRef.current,
        translateY: [0, -3, 0],
        duration: 1500,
        easing: 'easeInOutQuad',
        loop: true
      });
    }
    
    return () => {
      if (floatingAnimation) {
        floatingAnimation.pause();
      }
    };
  }, [isVisible]);
  
  // Animasi untuk muncul/hilangnya tombol
  useEffect(() => {
    if (containerRef.current) {
      if (isVisible) {
        anime({
          targets: containerRef.current,
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 300,
          easing: 'easeOutCubic'
        });
      } else {
        anime({
          targets: containerRef.current,
          opacity: [1, 0],
          translateY: [0, 20],
          duration: 300,
          easing: 'easeOutCubic'
        });
      }
    }
  }, [isVisible]);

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
  
  // Setup hover and tap animations for button
  useEffect(() => {
    if (buttonRef.current) {
      buttonRef.current.addEventListener('mouseenter', () => {
        anime({
          targets: buttonRef.current,
          scale: 1.05,
          duration: 200,
          easing: 'easeOutCubic'
        });
      });
      
      buttonRef.current.addEventListener('mouseleave', () => {
        anime({
          targets: buttonRef.current,
          scale: 1,
          duration: 200,
          easing: 'easeOutCubic'
        });
      });
      
      buttonRef.current.addEventListener('mousedown', () => {
        anime({
          targets: buttonRef.current,
          scale: 0.95,
          duration: 100,
          easing: 'easeOutCubic'
        });
      });
      
      buttonRef.current.addEventListener('mouseup', () => {
        anime({
          targets: buttonRef.current,
          scale: 1.05,
          duration: 100,
          easing: 'easeOutCubic'
        });
      });
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2"
      style={{ opacity: 0, transform: 'translateY(20px)' }}
    >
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
        <button
          ref={buttonRef}
          onClick={scrollToTop}
          className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#f8e8b0] to-[#f5df8e] shadow-lg focus:outline-none z-10 border-2 border-[#e6d080] hover:shadow-xl group cursor-pointer"
          aria-label="Back to top"
        >
          <div ref={chevronRef}>
            <ChevronUp className="h-5 w-5 text-[#38754b] group-hover:text-[#276035] transition-colors" />
          </div>
        </button>
      </div>
    </div>
  );
};

export default ButtonBringToTop;
