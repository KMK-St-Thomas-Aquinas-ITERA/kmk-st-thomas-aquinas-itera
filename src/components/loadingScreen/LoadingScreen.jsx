"use client";

import anime from "animejs/lib/anime.es.js";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";

export default function LoadingScreen() {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const circleRef = useRef(null);
  const containerRef = useRef(null);
  
  // Simulate loading progress
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1.5;
      });
    }, 30);
    
    return () => clearInterval(interval);
  }, []);
  
  // Animate the progress circle
  useEffect(() => {
    if (circleRef.current) {
      const circumference = 2 * Math.PI * 46; // 2πr where r=46
      const offset = circumference - ((loadingProgress / 100) * circumference);
      
      anime({
        targets: circleRef.current,
        strokeDashoffset: offset,
        easing: 'linear',
        duration: 100
      });
    }
  }, [loadingProgress]);
  
  // Setup exit animation
  useEffect(() => {
    // This will handle the exit animation when the component is unmounted
    return () => {
      if (containerRef.current) {
        anime({
          targets: containerRef.current,
          opacity: 0,
          duration: 500,
          easing: 'easeOutQuad'
        });
      }
    };
  }, []);
  
  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-[#FCEDC6] z-50 flex flex-col items-center justify-center"
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="smallGrid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="#795900"
                strokeWidth="0.5"
              />
            </pattern>
            <pattern
              id="grid"
              width="100"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <rect width="100" height="100" fill="url(#smallGrid)" />
              <path
                d="M 100 0 L 0 0 0 100"
                fill="none"
                stroke="#795900"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo with Circular Loading Animation */}
        <div className="relative">
          {/* Circular progress track (background) */}
          <svg 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 sm:w-48 sm:h-48" 
            viewBox="0 0 100 100"
          >
            <circle 
              cx="50" 
              cy="50" 
              r="46" 
              fill="transparent" 
              stroke="#795900" 
              strokeWidth="2" 
              strokeOpacity="0.2"
            />
          </svg>

          {/* Animated circular progress */}
          <svg 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 sm:w-48 sm:h-48 -rotate-90" 
            viewBox="0 0 100 100"
          >
            <circle 
              ref={circleRef}
              cx="50" 
              cy="50" 
              r="46" 
              fill="transparent" 
              stroke="#795900" 
              strokeWidth="3" 
              strokeLinecap="round"
              strokeDasharray="289.02652413"
              strokeDashoffset="289.02652413"
            />
          </svg>

          {/* Logo Container */}
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full flex items-center justify-center">
            <Image
              src="/logokmk.png" // Update this path to your actual logo file
              alt="Logo KMK St. Thomas Aquinas"
              width={110}
              height={110}
              className="rounded-full"
              priority
            />
          </div>
        </div>
        
        <h1 className="text-xl sm:text-2xl font-bold text-[#795900] mt-6 mb-1">KMK St. Thomas Aquinas</h1>
        <p className="text-sm sm:text-base text-[#795900]/80">Institut Teknologi Sumatera</p>
      </div>
    </div>
  );
}
