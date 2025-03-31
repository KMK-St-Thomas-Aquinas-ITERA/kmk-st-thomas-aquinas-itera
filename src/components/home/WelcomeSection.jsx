// src/components/home/WelcomeSection.jsx
"use client";

import Image from "next/image";
import { motion } from "motion/react";

const WelcomeSection = () => {
  return (
    <section
      id="welcome-section"
      className="pt-8 pb-12 sm:py-16 md:py-20 bg-gradient-to-b from-yellow-50 to-yellow-100/70 relative overflow-hidden"
    >
      <div className="absolute top-12 left-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-r from-yellow-200/30 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-12 right-0 w-32 sm:w-40 h-32 sm:h-40 bg-gradient-to-l from-yellow-200/30 to-transparent rounded-full blur-3xl"></div>
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <div className="relative w-full max-w-5xl mx-auto mb-8 sm:mb-16 hidden sm:block">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative h-60 sm:h-72 md:h-80 flex items-end justify-center"
            >
              <div className="relative w-40 md:w-48 h-56 md:h-64">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-transparent to-yellow-50/30 z-20 mix-blend-overlay"></div>
                <Image
                  src="/st-joseph.png"
                  alt="Patung Santo Yosef"
                  fill
                  className="object-contain z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)]"
                  sizes="(max-width: 640px) 160px, 192px"
                />
                <div className="absolute bottom-0 w-24 h-3 bg-black/20 rounded-full blur-md mx-auto left-0 right-0 z-0"></div>
              </div>
              <div className="absolute -inset-4 bg-gradient-radial from-yellow-100/20 via-transparent to-transparent rounded-full z-0"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              viewport={{ once: true }}
              className="relative h-64 sm:h-80 md:h-96 z-20"
            >
              <div className="absolute inset-0 z-10">
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-yellow-100/30 rounded-full blur-xl z-0"></div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-12 bg-yellow-50/30 blur-lg z-0"></div>

                <motion.div
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3/4 h-40 bg-gradient-to-b from-yellow-100/20 to-transparent skew-x-12 z-0"
                ></motion.div>
                <motion.div
                  animate={{
                    opacity: [0.2, 0.5, 0.2],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5,
                  }}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3/4 h-40 bg-gradient-to-b from-yellow-100/20 to-transparent -skew-x-12 z-0"
                ></motion.div>
              </div>

              <div className="relative w-full h-full">
                <Image
                  src="/bg-altar.png"
                  alt="Altar Gereja Katolik"
                  fill
                  className="object-contain z-20 drop-shadow-[0_15px_15px_rgba(0,0,0,0.4)]"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-yellow-50/10 mix-blend-overlay z-30"></div>
                <div className="absolute bottom-0 w-3/4 h-4 bg-black/20 rounded-full blur-lg mx-auto left-0 right-0 z-10"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              viewport={{ once: true }}
              className="relative h-60 sm:h-72 md:h-80 flex items-end justify-center"
            >
              <div className="relative w-40 md:w-48 h-56 md:h-64">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-transparent to-yellow-50/30 z-20 mix-blend-overlay"></div>
                <Image
                  src="/mary.png"
                  alt="Patung Bunda Maria"
                  fill
                  className="object-contain z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)]"
                  sizes="(max-width: 640px) 160px, 192px"
                />
                <div className="absolute bottom-0 w-24 h-3 bg-black/20 rounded-full blur-md mx-auto left-0 right-0 z-0"></div>
              </div>
              <div className="absolute -inset-4 bg-gradient-radial from-yellow-100/20 via-transparent to-transparent rounded-full z-0"></div>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ once: true }}
            className="absolute inset-0 pointer-events-none"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-yellow-50/10 to-transparent mix-blend-overlay"></div>
          </motion.div>
        </div>

        {/* Salib untuk mobile - Ditampilkan lebih menonjol */}
        <div className="sm:hidden flex justify-center mb-6 mt-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <div className="relative w-28 h-32">
              <Image
                src="/salib.webp"
                alt="Salib Kristus"
                fill
                className="object-contain drop-shadow-md"
                sizes="112px"
                priority
              />
            </div>
          </motion.div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-[#261A00]">
              Selamat Datang di <br /> KMK St. Thomas Aquinas <br /> Institut
              Teknologi Sumatera
            </h2>
            <div className="h-1 w-16 sm:w-24 bg-[#FC696D] mx-auto mb-5 sm:mb-8"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-sm sm:text-base lg:text-lg text-gray-700 mb-8 sm:mb-12 leading-relaxed px-4 sm:px-0">
              Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas Institut
              Teknologi Sumatera adalah komunitas iman yang mengajak semua
              mahasiswa Katolik untuk bertumbuh dalam kasih Kristus. Di sini,
              kita berbagi perjalanan iman, membangun persaudaraan sejati, dan
              melayani sesama dengan cinta kasih yang tulus.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12 px-4 sm:px-0"
          >
            <div className="flex flex-col items-center p-4 sm:p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-2 border border-yellow-100">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#FCEDC6] rounded-full flex items-center justify-center mb-3 sm:mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 sm:h-8 sm:w-8 text-[#795900]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 text-[#261A00]">
                Iman & Spiritualitas
              </h3>
              <p className="text-center text-xs sm:text-sm md:text-base text-gray-600">
                "Segala perkara dapat kutanggung di dalam Dia yang memberi
                kekuatan kepadaku" (Filipi 4:13). Bertumbuh dalam iman melalui
                doa, Ekaristi, dan pendalaman Kitab Suci.
              </p>
            </div>

            <div className="flex flex-col items-center p-4 sm:p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-2 border border-yellow-100">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#FCEDC6] rounded-full flex items-center justify-center mb-3 sm:mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 sm:h-8 sm:w-8 text-[#795900]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 text-[#261A00]">
                Persaudaraan
              </h3>
              <p className="text-center text-xs sm:text-sm md:text-base text-gray-600">
                "Beginilah kamu ketahui, bahwa kamu adalah murid-murid-Ku, yaitu
                jikalau kamu saling mengasihi" (Yohanes 13:35). Membangun relasi
                dan persaudaraan sejati dalam Kristus.
              </p>
            </div>

            <div className="flex flex-col items-center p-4 sm:p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-2 sm:col-span-2 md:col-span-1 mx-auto sm:max-w-xs md:max-w-none border border-yellow-100">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#FCEDC6] rounded-full flex items-center justify-center mb-3 sm:mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 sm:h-8 sm:w-8 text-[#795900]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 text-[#261A00]">
                Pelayanan
              </h3>
              <p className="text-center text-xs sm:text-sm md:text-base text-gray-600">
                "Sebab Anak Manusia juga datang bukan untuk dilayani, melainkan
                untuk melayani" (Markus 10:45). Mengembangkan semangat pelayanan
                dan berbagi kasih.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-yellow-100/70 to-transparent"></div>
    </section>
  );
};

export default WelcomeSection;
