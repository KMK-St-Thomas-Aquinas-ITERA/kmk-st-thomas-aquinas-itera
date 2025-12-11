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
              <div className="bg-[#FFF8EB] rounded-2xl p-8 md:p-12 border border-primary/10 relative overflow-hidden shadow-md">
                {/* Decorative Quote Watermark */}
                <div className="absolute left-4 md:left-8 top-4 md:top-6 text-primary/10 pointer-events-none">
                  <svg
                    width="80"
                    height="80"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="md:w-[120px] md:h-[120px]"
                  >
                    <path d="M6.5 10c-.223 0-.437.034-.65.065.069-.232.14-.468.254-.68.114-.308.292-.575.469-.844.148-.291.409-.488.601-.737.201-.242.475-.403.692-.604.213-.21.492-.315.714-.463.232-.133.434-.28.65-.35l.539-.222.474-.197-.485-1.938-.597.144c-.191.048-.424.104-.689.171-.271.05-.56.187-.882.312-.318.142-.686.238-1.028.466-.344.218-.741.4-1.091.692-.339.301-.748.562-1.05.945-.33.358-.656.734-.909 1.162-.293.408-.492.856-.702 1.299-.19.443-.343.896-.468 1.336-.237.882-.343 1.72-.384 2.437-.034.718-.014 1.315.028 1.747.015.204.043.402.063.539l.025.168.026-.006A4.5 4.5 0 1 0 6.5 10zm11 0c-.223 0-.437.034-.65.065.069-.232.14-.468.254-.68.114-.308.292-.575.469-.844.148-.291.409-.488.601-.737.201-.242.475-.403.692-.604.213-.21.492-.315.714-.463.232-.133.434-.28.65-.35l.539-.222.474-.197-.485-1.938-.597.144c-.191.048-.424.104-.689.171-.271.05-.56.187-.882.312-.317.143-.686.238-1.028.467-.344.218-.741.4-1.091.692-.339.301-.748.562-1.05.944-.33.358-.656.734-.909 1.162-.293.408-.492.856-.702 1.299-.19.443-.343.896-.468 1.336-.237.882-.343 1.72-.384 2.437-.034.718-.014 1.315.028 1.747.015.204.043.402.063.539l.025.168.026-.006A4.5 4.5 0 1 0 17.5 10z" />
                  </svg>
                </div>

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

                  <blockquote className="text-center text-xl md:text-2xl lg:text-3xl font-medium text-[#261A00] leading-relaxed">
                    <span className="font-playfair italic">
                      "Menjadikan KMK ITERA sebagai rumah untuk bertumbuh dalam
                      iman dan kasih, serta meningkatkan kualitas sumber daya
                      anggota KMK ITERA dan terlibat aktif di tengah
                      masyarakat."
                    </span>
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
