import React, { useEffect } from 'react';

const HeroBanner = ({ title, subtitle, createParticles }) => {
  useEffect(() => {
    // Particle background effect
    const particlesEl = document.querySelector(".particles-bg");
    if (particlesEl) {
      createParticles(particlesEl);
    }
  }, [createParticles]);

  return (
    <div className="hero-banner relative">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary"></div>
      
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 bg-pattern opacity-5"></div>
      
      {/* Particles effect */}
      <div className="particles-bg absolute inset-0"></div>
      
      <div className="container mx-auto px-4 h-full flex items-center">
        <div className="hero-content w-full md:w-3/5 lg:w-1/2 py-8 md:py-10 lg:py-12 relative z-10">
          {/* Cross symbol */}
          <div className="mb-3 md:mb-4">
            <div className="inline-flex items-center justify-center">
              <div className="relative w-6 h-6 md:w-8 md:h-8">
                <div className="absolute inset-0 w-full h-0.5 bg-white top-1/2 -mt-px"></div>
                <div className="absolute inset-0 h-full w-0.5 bg-white left-1/2 -ml-px"></div>
              </div>
            </div>
          </div>
          
          {/* Main title - Left-aligned */}
          <h1 className="text-left text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4 leading-tight">
            {title}
          </h1>
          
          {/* Subtitle - Left-aligned */}
          <p className="text-left text-sm md:text-base text-white/80 mb-4 md:mb-5 max-w-xl">
            {subtitle}
          </p>
          
          {/* Simple separator - Left-aligned */}
          <div className="w-12 md:w-16 h-0.5 bg-white/40 rounded-full mb-2"></div>
        </div>
      </div>
      
      {/* Diagonal bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-16 md:h-20 overflow-hidden">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 100 100" 
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="#ffffff"
        >
          <polygon points="0,100 100,0 100,100" />
        </svg>
      </div>
    </div>
  );
};

export default HeroBanner;