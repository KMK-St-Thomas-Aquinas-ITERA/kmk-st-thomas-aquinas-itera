import React, { forwardRef } from "react";

const MissionItem = ({ number, title, description, icon }) => {
  return (
    <div className="mission-card bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border-l-4 border-primary group hover:border-secondary h-full">
      <div className="flex h-full">
        {/* Number and Icon */}
        <div className="mission-number bg-gradient-to-br from-primary to-secondary p-4 text-white flex items-center justify-center w-20 group-hover:from-secondary group-hover:to-primary transition-all duration-300">
          <div className="text-center">
            <div className="flex justify-center mb-2">{icon}</div>
            <span className="text-lg font-bold">{number}</span>
          </div>
        </div>

        {/* Content */}
        <div className="mission-content p-4 md:p-6 flex-1 flex flex-col">
          <h3 className="font-bold text-lg md:text-xl text-primary mb-2 group-hover:text-secondary transition-colors duration-300">
            {title}
          </h3>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed flex-grow">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

const MissionSection = forwardRef((props, ref) => {
  // Data misi baru
  const missions = [
    {
      number: "01",
      title: "Menumbuhkan Iman dan Kasih",
      description:
        "Menumbuhkan iman dan kasih sebagai dasar kehidupan orang Katolik",
      icon: (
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
          className="w-6 h-6 text-white"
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
          className="w-6 h-6 text-white"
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
          className="w-6 h-6 text-white"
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
        <div className="absolute -top-6 -left-6 w-14 h-14 bg-secondary/10 rounded-full hidden md:block"></div>
        <div className="absolute -bottom-6 -right-6 w-18 h-18 bg-primary/10 rounded-full hidden md:block"></div>

        <div className="section-decoration absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-secondary rounded-full"></div>

        <div className="section-content bg-white rounded-2xl shadow-xl p-6 md:p-10 ml-6 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
            <svg
              viewBox="0 0 100 100"
              fill="currentColor"
              className="text-secondary"
            >
              <polygon points="50,5 61,35 91,35 68,57 79,87 50,70 21,87 32,57 9,35 39,35" />
            </svg>
          </div>

          <div className="relative z-10">
            <div className="flex items-center mb-8">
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
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <h2 className="section-title text-3xl md:text-4xl font-bold text-primary">
                Misi Kami
              </h2>
            </div>

            {/* Introduction Text */}
            <div className="text-center mb-8 max-w-3xl mx-auto">
              <p className="text-gray-600 text-lg leading-relaxed">
                Untuk mewujudkan visi kami, KMK St. Thomas Aquinas ITERA
                berkomitmen untuk menjalankan misi-misi berikut:
              </p>
            </div>

            {/* Mission Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {missions.map((mission, index) => (
                <div key={index} className="flex">
                  <MissionItem
                    number={mission.number}
                    title={mission.title}
                    description={mission.description}
                    icon={mission.icon}
                  />
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-6 text-center border border-primary/10">
              <p className="text-gray-700 text-base leading-relaxed">
                Melalui misi-misi ini, KMK St. Thomas Aquinas ITERA berkomitmen
                untuk menjadi Unit Kegiatan Mahasiswa yang membawa{" "}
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

MissionSection.displayName = "MissionSection";

export default MissionSection;
