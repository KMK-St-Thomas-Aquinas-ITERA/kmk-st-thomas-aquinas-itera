import React, { forwardRef } from 'react';

const MissionItem = ({ number, title, description, icon }) => {
  return (
    <div className="mission-card bg-white rounded-lg shadow-sm hover:shadow transition-shadow overflow-hidden border-l-4 border-primary flex">
      {/* Number and Icon - Now more compact */}
      <div className="mission-number bg-gradient-to-br from-primary to-secondary p-3 text-white flex items-center justify-center w-16 md:w-20">
        <div className="text-center">
          <div className="flex justify-center mb-1">
            {icon}
          </div>
          <span className="text-xl font-bold">{number}</span>
        </div>
      </div>
      
      {/* Content - Now more compact */}
      <div className="mission-content p-3 md:p-4 flex-1">
        <h3 className="font-bold text-base md:text-lg text-primary mb-1">
          {title}
        </h3>
        <p className="text-gray-700 text-sm md:text-base">
          {description}
        </p>
      </div>
    </div>
  );
};

const MissionSection = forwardRef(({ isActive }, ref) => {
  // Data misi baru
  const missions = [
    {
      number: "01",
      title: "Menumbuhkan Iman dan Kasih",
      description: "Menumbuhkan iman dan kasih sebagai dasar kehidupan orang Katolik",
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      number: "02",
      title: "Regenerasi Anggota",
      description: "Regenerasi KMK ITERA melalui peningkatan mutu anggota",
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      number: "03",
      title: "Meningkatkan Kekeluargaan",
      description: "Meningkatkan kekeluargaan dengan berlandaskan asas KMK ITERA",
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    {
      number: "04",
      title: "Membangun Kebersamaan",
      description: "Membangun kebersamaan antar sesama KMK ITERA baik di dalam maupun di luar KMK ITERA",
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      )
    }
  ];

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
            Misi Kami
          </h2>

          {/* Introduction Text - More Compact */}
          <div className="text-center mb-6 max-w-3xl mx-auto">
            <p className="text-gray-600">
              Untuk mewujudkan visi kami, KMK St. Thomas Aquinas ITERA berkomitmen untuk menjalankan misi-misi berikut:
            </p>
          </div>

          {/* Mission Cards Grid - Improved Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {missions.map((mission, index) => (
              <MissionItem 
                key={index}
                number={mission.number}
                title={mission.title}
                description={mission.description}
                icon={mission.icon}
              />
            ))}
          </div>

          {/* Footer - More Compact */}
          <div className="mt-6 bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-gray-700 text-sm">
              Melalui misi-misi ini, KMK St. Thomas Aquinas ITERA berkomitmen untuk menjadi komunitas yang 
              membawa kebaikan dan inspirasi bagi lingkungan kampus dan masyarakat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
});

MissionSection.displayName = 'MissionSection';

export default MissionSection;