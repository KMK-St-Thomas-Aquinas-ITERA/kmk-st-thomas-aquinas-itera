"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { heroSlides } from "@/lib/heroData";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 640px)");

    const handleMediaQueryChange = (e) => {
      setIsDesktop(e.matches);
    };

    handleMediaQueryChange(mediaQuery);
    mediaQuery.addEventListener("change", handleMediaQueryChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return isDesktop;
};

const ArrowIcon = ({ direction = "left" }) => (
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
      d={direction === "left" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
    />
  </svg>
);

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);
  const isDesktop = useIsDesktop();
  const handlePrev = () => swiperRef.current?.swiper.slidePrev();
  const handleNext = () => swiperRef.current?.swiper.slideNext();
  const handleGoTo = (index) => swiperRef.current?.swiper.slideToLoop(index);

  return (
    <section className="relative h-[45vh] sm:h-[80vh] md:h-[90vh] overflow-hidden">
      <Swiper
        ref={swiperRef}
        spaceBetween={0}
        centeredSlides={true}
        effect="fade"
        speed={1200}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        navigation={isDesktop ? true : false}
        pagination={false}
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        className="mySwiper h-full w-full"
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        loop={true}
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={index} className="relative">
            <div className="absolute inset-0 z-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                sizes="100vw"
                style={{ objectFit: "cover" }}
                className={activeIndex === index ? "hero-image" : ""}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#261A00]/60 via-[#261A00]/40 to-[#261A00]/20 z-10" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-10 h-full flex items-center relative z-20">
              <div className="max-w-2xl text-white ml-0 sm:ml-8 md:ml-12 hero-content">
                {index === 0 ? (
                  <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 font-poppins leading-tight hero-title">
                    {slide.title}
                  </h1>
                ) : (
                  <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 font-poppins leading-tight hero-title">
                    {slide.title}
                  </h2>
                )}
                <div className="h-0.5 sm:h-1 bg-[#FC696D] mb-3 sm:mb-6 shadow-lg hero-divider" />
                <p className="text-xs sm:text-lg md:text-xl lg:text-2xl font-light drop-shadow mb-4 sm:mb-6 hero-subtitle">
                  {slide.subtitle}
                </p>
                <p className="text-[10px] sm:text-sm md:text-base lg:text-lg max-w-lg opacity-90 drop-shadow mb-6 sm:mb-8 pl-3 border-l-2 border-[#FC696D]/70 hero-description">
                  {slide.description}
                </p>
                <div className="flex flex-wrap gap-2 sm:gap-4 hero-buttons">
                  <Link
                    href="/profil"
                    className="button group relative overflow-hidden px-3 py-1.5 text-[10px] sm:px-6 sm:py-3 sm:text-sm bg-[#FC696D] text-white rounded-lg font-medium transition-all duration-300 hover:shadow-xl flex items-center"
                  >
                    Tentang Kami
                  </Link>
                  <Link
                    href="/event"
                    className="button group relative overflow-hidden px-3 py-1.5 text-[10px] sm:px-6 sm:py-3 sm:text-sm bg-white text-[#261A00] rounded-lg font-medium transition-all duration-300 hover:shadow-xl flex items-center"
                  >
                    Kegiatan
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {!isDesktop && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30">
          <div className="flex items-center space-x-3 bg-black/20 backdrop-blur-sm rounded-full px-3 py-2 shadow-lg">
            <button
              onClick={handlePrev}
              className="w-8 h-8 flex items-center justify-center bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors"
              aria-label="Previous slide"
            >
              <ArrowIcon direction="left" />
            </button>

            <div className="flex items-center space-x-2">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleGoTo(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index ? "bg-white w-4" : "bg-white/50 w-2"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-8 h-8 flex items-center justify-center bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors"
              aria-label="Next slide"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default HeroSection;
