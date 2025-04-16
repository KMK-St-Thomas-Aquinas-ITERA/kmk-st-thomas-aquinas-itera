import React, { forwardRef, memo } from 'react';
import Image from "next/image";

const HistorySection = memo(forwardRef(({ isActive }, ref) => {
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
          <h2 className="section-title text-3xl md:text-4xl font-bold text-primary mb-6 md:mb-8">
            Sejarah Kami
          </h2>
          <div className="content-with-image flex flex-col-reverse md:flex-row items-center gap-6 md:gap-8">
            <div className="content-text flex-1 mt-6 md:mt-0">
              <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                KMK St. Thomas Aquinas ITERA didirikan pada tahun 2015
                sebagai wadah berkumpulnya mahasiswa Katolik di Institut
                Teknologi Sumatera. Diawali dari sekelompok kecil
                mahasiswa yang berkumpul untuk berdoa bersama, KMK
                kemudian berkembang menjadi organisasi yang lebih
                terstruktur dengan dukungan dari keuskupan setempat.
              </p>
              <p className="text-gray-700 leading-relaxed text-base md:text-lg mt-4">
                Seiring berjalannya waktu, KMK St. Thomas Aquinas ITERA
                telah menjadi rumah bagi ratusan mahasiswa Katolik yang
                menempuh pendidikan di ITERA. Berbagai kegiatan rohani
                dan sosial telah diadakan untuk membangun iman dan
                persaudaraan di antara anggotanya.
              </p>
              <p className="text-gray-700 leading-relaxed text-base md:text-lg mt-4">
                Nama St. Thomas Aquinas dipilih sebagai pelindung
                organisasi karena beliau dikenal sebagai seorang filsuf
                dan teolog yang menghargai ilmu pengetahuan dan iman,
                sesuai dengan semangat mahasiswa di institut teknologi.
              </p>
            </div>
            <div className="content-image relative w-full md:w-1/3 h-64 md:h-80 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/image2.webp"
                alt="Sejarah KMK St. Thomas Aquinas"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                priority={isActive}
                style={{ objectFit: "cover" }}
                className="transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-4 text-white">
                <p className="font-semibold">
                  Pendirian KMK St. Thomas Aquinas
                </p>
                <p className="text-sm">2015</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}));

HistorySection.displayName = 'HistorySection';

export default HistorySection;