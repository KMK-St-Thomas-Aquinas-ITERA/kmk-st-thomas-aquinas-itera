import React, { memo } from 'react';

const HeroBanner = memo(({ title, subtitle }) => {
  return (
    <div className="hero-banner relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary"></div>
      <div className="absolute inset-0 bg-pattern opacity-5"></div>
      
      <div className="container mx-auto px-4 h-full flex items-center">
        <div className="hero-content w-full lg:ml-16 md:w-3/5 lg:w-1/2 py-8 md:py-10 lg:py-12 relative z-10">
          <div className="mb-3 md:mb-4">
            <div className="inline-flex items-center justify-center">
              <div className="relative w-6 h-6 md:w-8 md:h-8">
                <div className="absolute inset-0 w-full h-0.5 bg-white top-1/2 -mt-px"></div>
                <div className="absolute inset-0 h-full w-0.5 bg-white left-1/2 -ml-px"></div>
              </div>
            </div>
          </div>
          
          <h1 className="text-left text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4 leading-tight">
            {title}
          </h1>
          
          <p className="text-left text-sm md:text-base text-white/80 mb-4 md:mb-5 max-w-xl">
            {subtitle}
          </p>
          
          <div className="w-12 md:w-16 h-0.5 bg-white/40 rounded-full mb-2"></div>
        </div>
      </div>
      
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
});

HeroBanner.displayName = 'HeroBanner';

export default HeroBanner;