import React, { forwardRef } from "react";

const VisionMissionSection = forwardRef((props, ref) => {
  // Data misi
  const missions = [
    {
      number: "01",
      title: "Menumbuhkan Iman dan Kasih",
      description:
        "Menumbuhkan iman dan kasih sebagai dasar kehidupan orang Katolik",
      icon: (
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
    },
    {
      number: "02",
      title: "Regenerasi Anggota",
      description: "Regenerasi KMK ITERA melalui peningkatan mutu anggota",
      icon: (
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
      ),
    },
    {
      number: "03",
      title: "Meningkatkan Kekeluargaan",
      description:
        "Meningkatkan kekeluargaan dengan berlandaskan asas KMK ITERA",
      icon: (
        <svg
          className="w-5 h-5 text-white"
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
      ),
    },
    {
      number: "04",
      title: "Membangun Kebersamaan",
      description:
        "Membangun kebersamaan antar sesama KMK ITERA baik di dalam maupun di luar KMK ITERA",
      icon: (
        <svg
          className="w-5 h-5 text-white"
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
      ),
    },
  ];

  return (
    <section ref={ref} className="section-container">
      <div className="relative">
        {/* Decorative elements */}
        <div className="absolute -top-8 -left-8 w-16 h-16 bg-primary/10 rounded-full hidden md:block"></div>
        <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-secondary/10 rounded-full hidden md:block"></div>

        <div className="section-decoration absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-secondary rounded-full"></div>

        <div className="section-content bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 md:p-10 ml-4 sm:ml-6 relative overflow-hidden">
          {/* Background decorative elements - hidden on mobile */}
          <div className="absolute top-4 right-4 w-24 h-24 opacity-5 hidden sm:block">
            <svg
              viewBox="0 0 100 100"
              fill="currentColor"
              className="text-secondary"
            >
              <path d="M50 10 L60 35 L85 35 L66 52 L76 77 L50 60 L24 77 L34 52 L15 35 L40 35 Z" />
            </svg>
          </div>

          <div className="relative z-10">
            {/* Main Title */}
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-3 sm:mb-4">
                Visi & Misi
              </h2>
              <div className="flex justify-center">
                <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
              </div>
            </div>

            {/* Vertical Layout - Vision and Mission in rows */}
            <div className="space-y-8 sm:space-y-12">
              {/* Vision Row */}
              <div className="vision-row">
                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-primary mb-2">
                    Visi
                  </h3>
                  <div className="flex justify-center">
                    <div className="w-12 sm:w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-primary/5 via-white to-secondary/5 rounded-lg sm:rounded-xl p-4 sm:p-6 md:p-8 border border-primary/10 relative overflow-hidden">
                  {/* Decorative Cross Element - hidden on mobile */}
                  <div className="absolute -right-4 -bottom-4 opacity-5 text-primary transform rotate-12 hidden sm:block">
                    <svg
                      width="80"
                      height="80"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M16,2V16H2V18H16V22H18V18H22V16H18V2H16Z" />
                    </svg>
                  </div>

                  <div className="relative z-10">
                    <blockquote className="text-center text-sm sm:text-base md:text-lg lg:text-xl font-medium text-primary leading-relaxed italic px-2">
                      "Menjadikan KMK ITERA sebagai rumah untuk bertumbuh dalam
                      iman dan kasih, serta meningkatkan kualitas sumber daya
                      anggota KMK ITERA dan terlibat aktif di tengah
                      masyarakat."
                    </blockquote>
                  </div>
                </div>
              </div>

              {/* Mission Row */}
              <div className="mission-row">
                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-primary mb-2">
                    Misi
                  </h3>
                  <div className="flex justify-center">
                    <div className="w-12 sm:w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                  </div>
                </div>

                {/* Mission Cards Grid - responsive grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                  {missions.map((mission, index) => (
                    <div
                      key={index}
                      className="mission-item bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border-l-4 border-primary group hover:border-secondary"
                    >
                      {/* Mobile Layout: Text only, no icon or number */}
                      <div className="flex flex-col sm:hidden p-3">
                        {/* Content for Mobile - No icon/number */}
                        <div className="mission-content text-center">
                          <h4 className="font-bold text-sm text-primary mb-2 group-hover:text-secondary transition-colors duration-300 leading-tight">
                            {mission.title}
                          </h4>
                          <p className="text-gray-700 text-xs leading-relaxed">
                            {mission.description}
                          </p>
                        </div>
                      </div>

                      {/* Desktop Layout: Side-by-side layout */}
                      <div className="hidden sm:flex items-start p-4">
                        {/* Number and Icon for Desktop */}
                        <div className="mission-number bg-gradient-to-br from-primary to-secondary p-3 text-white flex items-center justify-center w-14 h-14 rounded-lg mr-4 group-hover:from-secondary group-hover:to-primary transition-all duration-300 flex-shrink-0">
                          <div className="text-center">
                            <div className="flex justify-center mb-1">
                              {mission.icon}
                            </div>
                            <span className="text-xs font-bold">
                              {mission.number}
                            </span>
                          </div>
                        </div>

                        {/* Content for Desktop */}
                        <div className="mission-content flex-1">
                          <h4 className="font-bold text-base text-primary mb-1 group-hover:text-secondary transition-colors duration-300 leading-tight">
                            {mission.title}
                          </h4>
                          <p className="text-gray-700 text-sm leading-relaxed">
                            {mission.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 sm:mt-8 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg sm:rounded-xl p-4 sm:p-6 text-center border border-primary/10">
              <p className="text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed">
                Melalui visi dan misi ini, KMK St. Thomas Aquinas ITERA
                berkomitmen untuk menjadi Unit Kegiatan Mahasiswa yang membawa{" "}
                <span className="font-semibold text-primary">
                  kebaikan dan inspirasi
                </span>{" "}
                bagi lingkungan kampus dan masyarakat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

VisionMissionSection.displayName = "VisionMissionSection";

export default VisionMissionSection;
