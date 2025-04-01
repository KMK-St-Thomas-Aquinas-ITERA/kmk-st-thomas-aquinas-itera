"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  // Data statis didefinisikan sebagai konstanta di luar komponen atau di-memoize jika di dalam komponen
  const heroSlides = useMemo(() => [
    {
      image: "/bg-02.webp",
      title: "KMK St. Thomas Aquinas",
      subtitle: "Unit Kegiatan Mahasiswa Katolik Institut Teknologi Sumatera",
      description:
        "Bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan.",
    },
    {
      image: "/bg-01.webp",
      title: "Kegiatan Kami",
      subtitle: "Mengembangkan Iman & Persaudaraan",
      description:
        "Berbagai kegiatan rohani, sosial, dan pengembangan diri yang memperkuat iman dan persaudaraan.",
    },
    {
      image: "/bg-03.webp",
      title: "Pelayanan Rohani",
      subtitle: "Berbagi Kasih & Kebaikan",
      description:
        "Menghidupkan nilai Katolik melalui pelayanan kepada sesama dan komunitas kampus.",
    },
    {
      image: "/bg-04.webp",
      title: "Komunitas Mahasiswa",
      subtitle: "Persaudaraan dalam Keberagaman",
      description:
        "Membangun relasi dan persahabatan yang menghormati perbedaan di lingkungan kampus.",
    },
    {
      image: "/bg-05.webp",
      title: "Pengembangan Talenta",
      subtitle: "Talenta untuk Kemuliaan Tuhan",
      description:
        "Mengembangkan potensi dan bakat mahasiswa untuk melayani dan berbagi dengan sesama.",
    },
  ], []);

  const splitSubtitle = useMemo(() => (subtitle) => {
    const splitIndex = subtitle.indexOf("Institut");
    if (splitIndex !== -1) {
      const firstLine = subtitle.substring(0, splitIndex).trim();
      const secondLine = subtitle.substring(splitIndex).trim();
      return (
        <>
          <span>{firstLine}</span>
          <br />
          <span>{secondLine}</span>
        </>
      );
    }
    return subtitle;
  }, []);

  // Komponen AnimatedText yang dioptimalkan
  const AnimatedText = ({ text, delay = 0, className = "", charClassName = "" }) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {Array.from(text).map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.3,
            delay: delay + index * 0.025,
            ease: [0.2, 0.65, 0.3, 0.9],
          }}
          className={`inline-block ${charClassName} ${
            char === " " ? "mr-1.5" : ""
          }`}
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  );

  const navigationHandlers = useMemo(() => ({
    goToNextSlide: () => {
      if (swiperRef.current?.swiper) {
        swiperRef.current.swiper.slideNext();
      }
    },
    goToPrevSlide: () => {
      if (swiperRef.current?.swiper) {
        swiperRef.current.swiper.slidePrev();
      }
    },
    goToSlide: (index) => {
      if (swiperRef.current?.swiper) {
        swiperRef.current.swiper.slideTo(index + 1);
      }
    }
  }), []);

  // Memoize pagination bullets untuk performa
  const paginationBullets = useMemo(() => (
    <div className="flex items-center space-x-2">
      {heroSlides.map((_, index) => (
        <button
          key={index}
          onClick={() => navigationHandlers.goToSlide(index)}
          className={`w-2 h-2 rounded-full transition-all ${
            activeIndex === index ? "bg-white w-4" : "bg-white/50"
          }`}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
  ), [heroSlides, activeIndex, navigationHandlers]);

  return (
    <section className="relative h-[50vh] sm:h-[80vh] md:h-[90vh] overflow-hidden">
      {/* Mobile Navigation Indicators - Shown at the bottom */}
      <div className="absolute bottom-2 left-0 right-0 z-30 flex justify-center sm:hidden px-4">
        <div className="flex space-x-3 bg-black/10 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
          <button
            onClick={navigationHandlers.goToPrevSlide}
            className="w-8 h-8 flex items-center justify-center bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors"
            aria-label="Previous slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {paginationBullets}

          <button
            onClick={navigationHandlers.goToNextSlide}
            className="w-8 h-8 flex items-center justify-center bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors"
            aria-label="Next slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      <Swiper
        ref={swiperRef}
        spaceBetween={0}
        centeredSlides={true}
        effect="fade"
        speed={1200}
        autoplay={{
          delay: 5000, // Durasi slide ditingkatkan
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          renderBullet: function (index, className) {
            return `<span class="${className} w-4 h-4 md:w-5 md:h-5 bg-white opacity-60 backdrop-blur-sm rounded-full hover:opacity-100 transition-all duration-300"></span>`;
          },
        }}
        navigation={{
          prevEl: ".swiper-button-prev",
          nextEl: ".swiper-button-next",
        }}
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        className="mySwiper h-full w-full"
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        loop={true}
        lazy={{
          loadPrevNext: true,
          loadPrevNextAmount: 2
        }}
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={index} className="relative">
            <div className="absolute inset-0 z-0 overflow-hidden">
              <motion.div
                initial={{ scale: 1.1 }}
                animate={{
                  scale: activeIndex === index ? 1 : 1.1,
                  opacity: activeIndex === index ? 1 : 0.8,
                }}
                transition={{ duration: 5, ease: "easeOut" }}
                className="w-full h-full"
              >
                <div className="relative" />
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  style={{
                    objectFit: "cover"
                  }}
                  className="z-0"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#261A00]/90 via-[#261A00]/60 to-[#261A00]/20 z-10"></div>
                <div className="absolute inset-0 bg-black/20 z-5"></div>
              </motion.div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-10 h-full flex items-center relative z-20">
              <AnimatePresence mode="wait">
                {activeIndex === index && (
                  <motion.div
                    key={`slide-content-${index}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-2xl text-white ml-2 sm:ml-8 md:ml-12"
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden"
                    >
                      {/* Animasi Text per karakter untuk judul */}
                      <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 font-poppins leading-tight">
                        <AnimatedText
                          text={slide.title}
                          delay={0.3}
                          className="relative"
                          charClassName="relative hover:text-[#FC696D] transition-colors duration-300 drop-shadow-md"
                        />
                      </h1>
                    </motion.div>

                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: "4rem", opacity: 1 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.8,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                      className="h-0.5 sm:h-1.5 bg-[#FC696D] mb-1.5 sm:mb-6 shadow-lg overflow-hidden"
                    >
                      <motion.div
                        animate={{ x: ["0%", "100%", "0%"] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="h-full w-1/3 bg-white/50 blur-sm"
                      />
                    </motion.div>

                    {/* Animasi Text untuk subtitle dengan efek reveal */}
                    <div className="overflow-hidden mb-1 sm:mb-6">
                      <motion.p
                        initial={{ y: 30 }}
                        animate={{ y: 0 }}
                        transition={{
                          duration: 0.8,
                          delay: 1,
                          ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                        className="text-xs sm:text-lg md:text-xl lg:text-2xl font-light drop-shadow"
                      >
                        {splitSubtitle(slide.subtitle)}
                      </motion.p>
                    </div>

                    {/* Animasi untuk deskripsi dengan efek teks muncul dari kiri */}
                    <div className="overflow-hidden mb-2 sm:mb-8">
                      <motion.p
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{
                          duration: 0.8,
                          delay: 1.2,
                          ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                        className="text-[10px] sm:text-sm md:text-base lg:text-lg max-w-lg opacity-90 drop-shadow relative pl-3 border-l-2 border-[#FC696D]/70"
                      >
                        {slide.description}
                      </motion.p>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.8,
                        delay: 1.4,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                      className="flex flex-wrap gap-2 sm:gap-4"
                    >
                      <Link
                        href="/profil"
                        className="group relative overflow-hidden px-3 py-1.5 sm:px-6 sm:py-3 bg-[#FC696D] text-white rounded-lg text-[10px] sm:text-sm font-medium transition-all duration-300 hover:shadow-xl flex items-center"
                      >
                        <motion.span
                          initial={{ opacity: 1 }}
                          className="relative z-10"
                        >
                          Tentang Kami
                        </motion.span>
                        <motion.span
                          initial={{ x: 3 }}
                          whileHover={{
                            x: 8,
                            transition: {
                              duration: 0.3,
                              repeat: Infinity,
                              repeatType: "reverse",
                            },
                          }}
                          className="relative z-10 ml-1 sm:ml-2"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                          </svg>
                        </motion.span>
                        <span className="absolute inset-0 bg-gradient-to-r from-[#d84a4d] to-[#FC696D] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
                      </Link>
                      <Link
                        href="/event"
                        className="relative overflow-hidden px-3 py-1.5 sm:px-6 sm:py-3 bg-white text-[#261A00] rounded-lg text-[10px] sm:text-sm font-medium transition-all duration-300 hover:shadow-xl group"
                      >
                        <span className="relative z-10">Kegiatan</span>
                        <motion.span
                          initial={{ width: "0%" }}
                          whileHover={{ width: "100%" }}
                          transition={{ duration: 0.5 }}
                          className="absolute inset-0 bg-gradient-to-r from-yellow-100 to-yellow-200 transform origin-left z-0"
                        ></motion.span>
                      </Link>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SwiperSlide>
        ))}

        {/* Desktop Navigation Buttons - Hidden on mobile */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 1.6 }}
          className="swiper-button-prev !hidden sm:!flex !text-white !w-10 !h-10 sm:!w-14 sm:!h-14 !bg-black/40 backdrop-blur-sm !rounded-full items-center justify-center !left-4 sm:!left-6 hover:!bg-black/60 transition-all duration-300 after:!text-base sm:after:!text-xl after:content-['←'] !shadow-lg"
        ></motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 1.6 }}
          className="swiper-button-next !hidden sm:!flex !text-white !w-10 !h-10 sm:!w-14 sm:!h-14 !bg-black/40 backdrop-blur-sm !rounded-full items-center justify-center !right-4 sm:!right-6 hover:!bg-black/60 transition-all duration-300 after:!text-base sm:after:!text-xl after:content-['→'] !shadow-lg"
        ></motion.div>
      </Swiper>

      {/* Overlay Elements */}
      <div className="absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-yellow-50 to-transparent"></div>
    </section>
  );
};

export default HeroSection;
