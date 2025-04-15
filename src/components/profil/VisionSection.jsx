import React, { forwardRef } from 'react';

const VisionSection = forwardRef(({ isActive }, ref) => {
  return (
    <section
      ref={ref}
      className={`tab-content-section ${
        isActive ? "tab-content-active" : "hidden"
      }`}
    >
      <div className="relative">
        <div className="section-decoration absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-secondary"></div>
        <div className="section-content bg-white rounded-lg shadow-lg p-4 md:p-8 ml-4">
          <h2 className="section-title text-3xl md:text-4xl font-bold text-primary mb-6 md:mb-8 text-center">
            Visi Kami
          </h2>

          {/* Banner Visi dengan Design Baru */}
          <div className="vision-container bg-gradient-to-r from-primary/5 via-white to-secondary/5 rounded-xl p-6 md:p-10 border border-primary/10 mb-8 md:mb-10 relative overflow-hidden">
            {/* Decorative Cross Element */}
            <div className="absolute -right-6 -bottom-6 opacity-5 text-primary">
              <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16,2V16H2V18H16V22H18V18H22V16H18V2H16Z" />
              </svg>
            </div>
            
            <div className="vision-content relative z-10">
              <div className="mb-6 md:mb-8 flex justify-center">
                <div className="w-16 h-1 bg-primary rounded-full"></div>
              </div>
              
              <p className="text-center text-lg md:text-2xl lg:text-3xl font-medium text-primary leading-relaxed">
                "Menjadikan KMK ITERA sebagai rumah untuk bertumbuh dalam iman dan kasih, serta meningkatkan kualitas sumber daya anggota KMK ITERA dan terlibat aktif di tengah masyarakat."
              </p>
              
              <div className="flex justify-center mt-6 md:mt-8">
                <div className="w-16 h-1 bg-primary rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

VisionSection.displayName = 'VisionSection';

export default VisionSection;