import React from "react";

const CallToAction = ({
  title = "Mari Bergabung dengan KMK St. Thomas Aquinas",
  description = "Kami mengundang semua mahasiswa Katolik ITERA untuk bergabung dan bertumbuh bersama dalam Unit Kegiatan Mahasiswa yang penuh kasih dan kebersamaan.",
  buttonText = "Gabung Menjadi Anggota",
  buttonLink = "https://www.instagram.com/kmkitera",
  bgStartColor = "#8B2E2F",
  bgEndColor = "#AD7E2D",
}) => {
  const sectionStyle = {
    backgroundImage: `linear-gradient(to bottom right, ${bgStartColor}, ${bgEndColor})`,
  };

  return (
    <section
      className="py-14 sm:py-20 md:py-24 relative overflow-hidden"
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
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-5 sm:mb-7">
          {title}
        </h2>
        <div className="h-1 w-16 sm:w-24 md:w-32 bg-[#E6C656] mx-auto mb-6 sm:mb-10"></div>
        <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-8 sm:mb-10 max-w-2xl mx-auto px-2">
          {description}
        </p>
        <a
          className="px-6 py-3 sm:px-10 sm:py-4 bg-white text-[#8B2E2F] rounded-full text-sm sm:text-base font-bold hover:bg-[#FFF8EB] transition-all duration-300 shadow-xl hover:shadow-2xl inline-flex items-center gap-2 sm:gap-3 hover:scale-105 active:scale-95 border-2 border-white/20"
          href={buttonLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{buttonText}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 sm:h-6 sm:w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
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
