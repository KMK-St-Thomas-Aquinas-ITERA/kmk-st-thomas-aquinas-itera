import React, { forwardRef, memo } from "react";
import Image from "next/image";

const HistorySection = memo(
  forwardRef((props, ref) => {
    return (
      <section ref={ref} className="section-container">
        <div className="relative">
          {/* Decorative elements */}
          <div className="absolute -top-6 -left-6 w-12 h-12 bg-primary/10 rounded-full hidden md:block"></div>
          <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-secondary/10 rounded-full hidden md:block"></div>

          <div className="section-decoration absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-secondary rounded-full"></div>

          <div className="section-content bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 md:p-10 ml-4 sm:ml-6 relative overflow-hidden">
            {/* Background pattern - hidden on mobile */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-5 hidden sm:block">
              <svg
                viewBox="0 0 100 100"
                fill="currentColor"
                className="text-primary"
              >
                <circle cx="50" cy="20" r="3" />
                <circle cx="20" cy="50" r="3" />
                <circle cx="80" cy="50" r="3" />
                <circle cx="50" cy="80" r="3" />
                <path
                  d="M50,20 L50,80 M20,50 L80,50"
                  stroke="currentColor"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="flex items-center mb-4 sm:mb-6 md:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary to-secondary rounded-lg sm:rounded-xl flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <h2 className="section-title text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-primary">
                  Sejarah
                </h2>
              </div>

              <div className="content-with-image flex flex-col-reverse lg:flex-row items-start gap-6 sm:gap-8 md:gap-12">
                <div className="content-text flex-1 space-y-4 sm:space-y-6">
                  <div className="prose-section">
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg font-medium text-primary/80 mb-3 sm:mb-4">
                      Perjalanan yang Dimulai dari Hati
                    </p>
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
                      KMK St. Thomas Aquinas ITERA didirikan pada tahun{" "}
                      <span className="font-semibold text-primary">2015</span>
                      sebagai wadah berkumpulnya mahasiswa Katolik di Institut
                      Teknologi Sumatera. Diawali dari sekelompok kecil
                      mahasiswa yang berkumpul untuk berdoa bersama, KMK
                      kemudian berkembang menjadi organisasi yang lebih
                      terstruktur dengan dukungan dari keuskupan setempat.
                    </p>
                  </div>

                  <div className="prose-section">
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
                      Seiring berjalannya waktu, KMK St. Thomas Aquinas ITERA
                      telah menjadi{" "}
                      <span className="font-semibold text-primary">
                        rumah bagi ratusan mahasiswa Katolik
                      </span>{" "}
                      yang menempuh pendidikan di ITERA. Berbagai kegiatan
                      rohani dan sosial telah diadakan untuk membangun iman dan
                      persaudaraan di antara anggotanya.
                    </p>
                  </div>

                  <div className="prose-section">
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
                      Nama{" "}
                      <span className="font-semibold text-primary">
                        St. Thomas Aquinas
                      </span>{" "}
                      dipilih sebagai pelindung organisasi karena beliau dikenal
                      sebagai seorang filsuf dan teolog yang menghargai ilmu
                      pengetahuan dan iman, sesuai dengan semangat mahasiswa di
                      institut teknologi.
                    </p>
                  </div>

                  {/* Timeline highlights */}
                  <div className=" bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg sm:rounded-xl p-4 sm:p-6 mt-6 sm:mt-8">
                    <h4 className="font-bold text-primary mb-3 sm:mb-4 text-sm sm:text-base">
                      Tonggak Sejarah
                    </h4>
                    <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm md:text-base">
                      <div className="flex items-center">
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-primary rounded-full mr-2 sm:mr-3 flex-shrink-0"></div>
                        <span>
                          <strong>2015:</strong> Pendirian KMK St. Thomas
                          Aquinas ITERA
                        </span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-secondary rounded-full mr-2 sm:mr-3 flex-shrink-0"></div>
                        <span>
                          <strong>2016-2018:</strong> Pembentukan struktur
                          organisasi
                        </span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-primary rounded-full mr-2 sm:mr-3 flex-shrink-0"></div>
                        <span>
                          <strong>2019-sekarang:</strong> Pengembangan program
                          dan kegiatan
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="content-image relative w-full lg:w-2/5 xl:w-1/3">
                  <div className="relative aspect-[3/2] rounded-xl sm:rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl">
                    <Image
                      src="/bg-sejarah.JPG"
                      alt="Sejarah KMK St. Thomas Aquinas"
                      fill
                      priority
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                      className="transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-full p-3 sm:p-4 md:p-6 text-white">
                      <p className="font-bold text-sm sm:text-base md:text-lg mb-1">
                        Pelantikan Badan Pengurus Harian
                      </p>
                      <p className="text-white/80 text-xs sm:text-sm md:text-base">
                        Periode 2023/2024  
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  })
);

HistorySection.displayName = "HistorySection";
export default HistorySection;
