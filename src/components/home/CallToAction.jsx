"use client";

import React from "react";

const CallToAction = ({
  title = "Mari Bergabung dengan KMK St. Thomas Aquinas",
  description = "Kami mengundang semua mahasiswa Katolik ITERA untuk bergabung dan bertumbuh bersama dalam komunitas yang penuh kasih dan kebersamaan.",
  buttonText = "Hubungi Kami",
  buttonLink = "https://www.instagram.com/kmkitera",
  bgStartColor = "#8B2E2F",
  bgEndColor = "#AD7E2D",
}) => {
  // Untuk menghindari masalah dengan template literals dalam className
  const sectionStyle = {
    backgroundImage: `linear-gradient(to bottom right, ${bgStartColor}, ${bgEndColor})`,
  };

  return (
    <section
      className="py-10 sm:py-16 relative overflow-hidden"
      style={sectionStyle}
    >
      <div className="absolute inset-0 z-0 opacity-10">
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
                stroke="white"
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
                stroke="white"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <div className="container mx-auto px-4 sm:px-6 md:px-10 text-center relative z-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
          {title}
        </h2>
        <div className="h-1 w-16 sm:w-24 md:w-32 bg-[#E6C656] mx-auto mb-4 sm:mb-8"></div>
        <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
          {description}
        </p>
        <a
          className="px-5 py-2.5 sm:px-8 sm:py-4 bg-[#E2B732] text-[#7A1818] rounded-lg text-sm sm:text-base font-medium hover:bg-[#F0CA45] transition-all duration-300 shadow-lg inline-flex items-center gap-1.5 sm:gap-2 hover:scale-105 active:scale-95"
          href={buttonLink}
        >
          <span>{buttonText}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 sm:h-5 sm:w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </a>
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-24 sm:w-32 h-24 sm:h-32 rounded-full bg-[#A33E3E]/15 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 sm:w-40 h-32 sm:h-40 rounded-full bg-[#E6C656]/15 blur-3xl"></div>
      </div>
    </section>
  );
};

export default CallToAction;
