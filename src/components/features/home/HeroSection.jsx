"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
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

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);
  const isDesktop = useIsDesktop();

  const handlePrev = () => swiperRef.current?.swiper.slidePrev();
  const handleNext = () => swiperRef.current?.swiper.slideNext();
  const handleGoTo = (index) => swiperRef.current?.swiper.slideToLoop(index);

  return (
    <section className="relative h-[62vh] sm:h-[82vh] md:h-[88vh] min-h-[460px] max-h-[860px] overflow-hidden bg-[#140E05]">
      <Swiper
        ref={swiperRef}
        spaceBetween={0}
        centeredSlides={true}
        effect="fade"
        speed={1000}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        navigation={isDesktop}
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
              {/* Cinematic directional scrim: razor-sharp text on left, clear faces on right */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#140E05]/88 via-[#140E05]/54 to-[#140E05]/15 z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140E05]/75 via-[#140E05]/15 to-[#140E05]/25 z-10" />
            </div>

            <div className="container mx-auto px-5 sm:px-8 lg:px-12 h-full flex items-center relative z-20">
              <div className="max-w-2xl text-[#FFF8EB] ml-0 sm:ml-8 md:ml-12 hero-content">
                {/* Ornamental gold eyebrow */}
                <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs md:text-sm font-medium tracking-[0.06em] text-[#FCEDC6] drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)] mb-3 sm:mb-4 hero-subtitle">
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-1.5"
                  >
                    <span className="w-6 sm:w-8 h-[1.5px] bg-gradient-to-r from-transparent to-[#F5D68E]" />
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#F5D68E]" />
                  </span>
                  <span>{slide.subtitle}</span>
                </div>

                {index === 0 ? (
                  <h1 className="font-playfair text-3xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] font-semibold text-[#FFF8EB] drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)] mb-4 sm:mb-5 leading-[1.08] tracking-[-0.02em] hero-title">
                    {slide.title}
                  </h1>
                ) : (
                  <h2 className="font-playfair text-3xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] font-semibold text-[#FFF8EB] drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)] mb-4 sm:mb-5 leading-[1.08] tracking-[-0.02em] hero-title">
                    {slide.title}
                  </h2>
                )}

                {/* Tapered gold-to-maroon ornamental divider */}
                <div
                  aria-hidden="true"
                  className="flex items-center gap-2 mb-4 sm:mb-5"
                >
                  <span className="w-2 h-2 rotate-45 bg-[#F5D68E] flex-shrink-0" />
                  <span className="w-24 sm:w-32 h-[2px] bg-gradient-to-r from-[#F5D68E] via-[#D4AF37]/80 to-transparent rounded-full" />
                </div>

                <p className="text-xs sm:text-base md:text-[1.08rem] max-w-xl text-[#FFF8EB]/92 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)] leading-relaxed mb-7 sm:mb-9 hero-description text-pretty">
                  {slide.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 hero-buttons">
                  <Link
                    href="/profil/"
                    className="group inline-flex items-center gap-2.5 px-6 py-2.5 sm:px-7 sm:py-3 rounded-lg bg-gradient-to-r from-[#F5D68E] via-[#FCEDC6] to-[#F5D68E] hover:from-[#FFE4A0] hover:to-[#FFE4A0] text-[#261A00] text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 shadow-[0_8px_24px_rgba(245,214,142,0.28)] hover:shadow-[0_10px_28px_rgba(245,214,142,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCEDC6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#140E05]"
                  >
                    <span>Tentang Kami</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#795900] transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/event/"
                    className="inline-flex items-center gap-2 px-6 py-2.5 sm:px-7 sm:py-3 rounded-lg bg-[#261A00]/50 hover:bg-[#8B2E2F] text-[#FFF8EB] backdrop-blur-md border border-[#FCEDC6]/45 hover:border-[#8B2E2F] text-xs sm:text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCEDC6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#140E05]"
                  >
                    <span>Lihat Kegiatan</span>
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Centered slide indicators */}
      {isDesktop ? (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleGoTo(index)}
              className={`h-[3px] transition-all duration-300 cursor-pointer ${
                activeIndex === index
                  ? "bg-[#E8D5A3] w-8"
                  : "bg-white/45 hover:bg-white/75 w-4"
              }`}
              aria-label={`Ke slide ${index + 1}`}
            />
          ))}
        </div>
      ) : (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
          <div className="flex items-center gap-2.5 bg-[#140E05]/45 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5">
            <button
              type="button"
              onClick={handlePrev}
              className="w-7 h-7 flex items-center justify-center rounded-full text-[#FFF8EB]/85 hover:bg-white/15 transition-colors"
              aria-label="Slide sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.8} />
            </button>

            <div className="flex items-center gap-1.5">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleGoTo(index)}
                  className={`h-[3px] transition-all duration-300 ${
                    activeIndex === index
                      ? "bg-[#E8D5A3] w-5"
                      : "bg-white/45 w-2"
                  }`}
                  aria-label={`Ke slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="w-7 h-7 flex items-center justify-center rounded-full text-[#FFF8EB]/85 hover:bg-white/15 transition-colors"
              aria-label="Slide berikutnya"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      )}

      {/* Seamless transition into WelcomeSection (#FFF8EB) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-[#FFF8EB] to-transparent" />
    </section>
  );
};

export default HeroSection;
