import React, { forwardRef } from "react";

const VisionSection = forwardRef((props, ref) => {
  return (
    <section ref={ref} className="section-container">
      <div className="relative">
        {/* Decorative elements */}
        <div className="absolute -top-8 -left-8 w-16 h-16 bg-primary/10 rounded-full hidden md:block"></div>
        <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-secondary/10 rounded-full hidden md:block"></div>

        <div className="section-decoration absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-secondary rounded-full"></div>

        <div className="section-content bg-white rounded-2xl shadow-xl p-6 md:p-10 ml-6 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-4 right-4 w-24 h-24 opacity-5">
            <svg
              viewBox="0 0 100 100"
              fill="currentColor"
              className="text-secondary"
            >
              <path d="M50 10 L60 35 L85 35 L66 52 L76 77 L50 60 L24 77 L34 52 L15 35 L40 35 Z" />
            </svg>
          </div>

          <div className="relative z-10">
            <div className="flex items-center mb-6 md:mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mr-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
              <h2 className="section-title text-3xl md:text-4xl font-bold text-primary">
                Visi Kami
              </h2>
            </div>

            {/* Enhanced Vision Container */}
            <div className="vision-container relative">
              {/* Main vision card */}
              <div className="bg-gradient-to-br from-primary/5 via-white to-secondary/5 rounded-2xl p-8 md:p-12 border border-primary/10 relative overflow-hidden">
                {/* Decorative Cross Element */}
                <div className="absolute -right-8 -bottom-8 opacity-5 text-primary transform rotate-12">
                  <svg
                    width="120"
                    height="120"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M16,2V16H2V18H16V22H18V18H22V16H18V2H16Z" />
                  </svg>
                </div>

                <div className="vision-content relative z-10">
                  <div className="mb-8 flex justify-center">
                    <div className="flex space-x-2">
                      <div className="w-4 h-1 bg-primary rounded-full"></div>
                      <div className="w-8 h-1 bg-secondary rounded-full"></div>
                      <div className="w-4 h-1 bg-primary rounded-full"></div>
                    </div>
                  </div>

                  <blockquote className="text-center text-xl md:text-2xl lg:text-3xl font-medium text-primary leading-relaxed italic">
                    "Menjadikan KMK ITERA sebagai rumah untuk bertumbuh dalam
                    iman dan kasih, serta meningkatkan kualitas sumber daya
                    anggota KMK ITERA dan terlibat aktif di tengah masyarakat."
                  </blockquote>

                  <div className="flex justify-center mt-8">
                    <div className="flex space-x-2">
                      <div className="w-4 h-1 bg-primary rounded-full"></div>
                      <div className="w-8 h-1 bg-secondary rounded-full"></div>
                      <div className="w-4 h-1 bg-primary rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vision pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="vision-pillar bg-white rounded-xl p-6 shadow-lg border-l-4 border-primary hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <svg
                      className="w-6 h-6 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                  </div>
                  <h4 className="font-bold text-primary mb-2">Rumah Iman</h4>
                  <p className="text-gray-600 text-sm">
                    Menjadi tempat bertumbuh dalam iman dan kasih Kristus
                  </p>
                </div>

                <div className="vision-pillar bg-white rounded-xl p-6 shadow-lg border-l-4 border-secondary hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                    <svg
                      className="w-6 h-6 text-secondary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <h4 className="font-bold text-secondary mb-2">
                    Peningkatan Kualitas
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Mengembangkan sumber daya anggota secara berkelanjutan
                  </p>
                </div>

                <div className="vision-pillar bg-white rounded-xl p-6 shadow-lg border-l-4 border-primary hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <svg
                      className="w-6 h-6 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                      />
                    </svg>
                  </div>
                  <h4 className="font-bold text-primary mb-2">
                    Keterlibatan Aktif
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Berpartisipasi aktif dalam kehidupan bermasyarakat
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

VisionSection.displayName = "VisionSection";

export default VisionSection;
