"use client";

import Image from "next/image";
import { useMemo, useRef, useEffect, useState } from "react";
import anime from "animejs/lib/anime.es.js";

const ValueCard = ({ icon, title, description }) => (
  <div className="flex flex-col items-center p-4 sm:p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-2 border border-yellow-100 h-full">
    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#FCEDC6] rounded-full flex items-center justify-center mb-3 sm:mb-4">
      {icon}
    </div>
    <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 text-[#261A00]">
      {title}
    </h3>
    <p className="text-center text-xs sm:text-sm md:text-base text-gray-600 flex-1 flex items-center">
      {description}
    </p>
  </div>
);

const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated.current) {
        setIsIntersecting(true);
        hasAnimated.current = true;
      }
    }, options);

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [options]);

  return [elementRef, isIntersecting];
};

const StatueImage = ({ src, alt, position, isDesktop }) => {
  const [statueRef, isVisible] = useIntersectionObserver({
    threshold: 0.2,
    rootMargin: "0px 0px -100px 0px",
  });

  useEffect(() => {
    if (isDesktop && isVisible && statueRef.current) {
      anime({
        targets: statueRef.current,
        opacity: [0, 1],
        translateX:
          position === "left"
            ? [-50, 0]
            : position === "right"
            ? [50, 0]
            : [0, 0],
        easing: "easeOutQuad",
        duration: 800,
        delay: position === "right" ? 100 : 0,
      });
    }
  }, [isDesktop, isVisible, position]);

  return (
    <div
      ref={statueRef}
      className="relative h-60 sm:h-72 md:h-80 flex items-end justify-center"
      style={isDesktop ? { opacity: 0 } : {}}
    >
      <div className="relative w-40 md:w-48 h-56 md:h-64">
        <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-transparent to-yellow-50/30 z-20 mix-blend-overlay"></div>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain z-10 drop-shadow-[0_15px_10px_rgba(0,0,0,0.5)]"
          sizes="(max-width: 640px) 160px, 192px"
        />
        <div className="absolute bottom-0 w-24 h-3 bg-black/20 rounded-full blur-md mx-auto left-0 right-0 z-0"></div>
      </div>
      <div className="absolute -inset-4 bg-gradient-radial from-yellow-100/20 via-transparent to-transparent rounded-full z-0"></div>
    </div>
  );
};

export default function WelcomeSection() {
  const [isDesktop, setIsDesktop] = useState(false);

  const [sectionRef, isSectionVisible] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  });

  const [centerAltarRef, isAltarVisible] = useIntersectionObserver({
    threshold: 0.3,
  });

  const [titleRef, isTitleVisible] = useIntersectionObserver({
    threshold: 0.5,
  });

  const [descriptionRef, isDescriptionVisible] = useIntersectionObserver({
    threshold: 0.5,
  });

  const [cardsContainerRef, isCardsVisible] = useIntersectionObserver({
    threshold: 0.2,
  });

  const [mobileCrossRef, isMobileCrossVisible] = useIntersectionObserver({
    threshold: 0.5,
  });

  const glowRef1 = useRef(null);
  const glowRef2 = useRef(null);

  const animationsApplied = useRef({
    altar: false,
    title: false,
    description: false,
    cards: false,
    mobileCross: false,
    glow: false,
  });

  useEffect(() => {
    const checkIfDesktop = () => {
      setIsDesktop(window.innerWidth >= 640);
    };

    checkIfDesktop();
    window.addEventListener("resize", checkIfDesktop);

    return () => window.removeEventListener("resize", checkIfDesktop);
  }, []);

  useEffect(() => {
    if (
      !isDesktop ||
      !isAltarVisible ||
      !centerAltarRef.current ||
      animationsApplied.current.altar
    )
      return;

    anime({
      targets: centerAltarRef.current,
      opacity: [0, 1],
      translateY: [30, 0],
      easing: "easeOutQuad",
      duration: 800,
      delay: 200,
    });

    animationsApplied.current.altar = true;
  }, [isDesktop, isAltarVisible]);

  useEffect(() => {
    if (
      !isDesktop ||
      !isTitleVisible ||
      !titleRef.current ||
      animationsApplied.current.title
    )
      return;

    anime({
      targets: titleRef.current,
      opacity: [0, 1],
      translateY: [20, 0],
      easing: "easeOutQuad",
      duration: 600,
    });

    animationsApplied.current.title = true;
  }, [isDesktop, isTitleVisible]);

  useEffect(() => {
    if (
      !isDesktop ||
      !isDescriptionVisible ||
      !descriptionRef.current ||
      animationsApplied.current.description
    )
      return;

    anime({
      targets: descriptionRef.current,
      opacity: [0, 1],
      translateY: [20, 0],
      easing: "easeOutQuad",
      duration: 600,
      delay: 200,
    });

    animationsApplied.current.description = true;
  }, [isDesktop, isDescriptionVisible]);

  useEffect(() => {
    if (
      !isDesktop ||
      !isCardsVisible ||
      !cardsContainerRef.current ||
      animationsApplied.current.cards
    )
      return;

    anime({
      targets: cardsContainerRef.current.children,
      opacity: [0, 1],
      translateY: [20, 0],
      easing: "easeOutQuad",
      duration: 600,
      delay: anime.stagger(100, { start: 300 }),
    });

    animationsApplied.current.cards = true;
  }, [isDesktop, isCardsVisible]);

  useEffect(() => {
    if (
      !isDesktop ||
      !isAltarVisible ||
      !glowRef1.current ||
      !glowRef2.current ||
      animationsApplied.current.glow
    )
      return;

    const glowAnimation = anime({
      targets: [glowRef1.current, glowRef2.current],
      opacity: [0.2, 0.5, 0.2],
      easing: "easeInOutSine",
      duration: 8000,
      loop: true,
      autoplay: true,
    });

    animationsApplied.current.glow = true;

    return () => {
      glowAnimation.pause();
    };
  }, [isDesktop, isAltarVisible]);

  useEffect(() => {
    if (
      isDesktop ||
      !isMobileCrossVisible ||
      !mobileCrossRef.current ||
      animationsApplied.current.mobileCross
    )
      return;

    anime({
      targets: mobileCrossRef.current,
      opacity: [0, 1],
      scale: [0.8, 1],
      easing: "easeOutQuad",
      duration: 1200,
    });

    animationsApplied.current.mobileCross = true;
  }, [isDesktop, isMobileCrossVisible]);

  const valueCards = useMemo(
    () => [
            {
        icon: (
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
        ),
        title: "Pelayanan",
        description: (
          <>
            "Sebab Anak Manusia juga datang bukan untuk dilayani, melainkan
            untuk melayani"
            <br />
            (Markus 10:45)
          </>
        ),
      },
      {
        icon: (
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
        ),
        title: "Iman",
        description: (
          <>
            "Segala perkara dapat kutanggung di dalam Dia yang memberi kekuatan
            kepadaku"
            <br />
            (Filipi 4:13)
          </>
        ),
      },
      {
        icon: (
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
        ),
        title: "Persaudaraan",
        description: (
          <>
            "Beginilah kamu ketahui, bahwa kamu adalah murid-murid-Ku, yaitu
            jikalau kamu saling mengasihi"
            <br />
            (Yohanes 13:35)
          </>
        ),
      },
    ],
    []
  );

  return (
    <section
      id="welcome-section"
      ref={sectionRef}
      className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-yellow-50 to-yellow-100/70 relative overflow-hidden"
    >
      <div className="absolute top-12 left-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-r from-yellow-200/30 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-12 right-0 w-32 sm:w-40 h-32 sm:h-40 bg-gradient-to-l from-yellow-200/30 to-transparent rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <div className="relative w-full max-w-5xl mx-auto mb-8 sm:mb-16 hidden sm:block">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-center">
            <StatueImage
              src="/st-joseph.png"
              alt="Patung Santo Yosef"
              position="left"
              isDesktop={isDesktop}
            />

            <div
              ref={centerAltarRef}
              className="relative h-64 sm:h-80 md:h-96 z-20"
              style={isDesktop ? { opacity: 0 } : {}}
            >
              <div className="absolute inset-0 z-10">
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-yellow-100/30 rounded-full blur-xl z-0"></div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-12 bg-yellow-50/30 blur-lg z-0"></div>

                <div
                  ref={glowRef1}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3/4 h-40 bg-gradient-to-b from-yellow-100/20 to-transparent skew-x-12 z-0"
                ></div>
                <div
                  ref={glowRef2}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3/4 h-40 bg-gradient-to-b from-yellow-100/20 to-transparent -skew-x-12 z-0"
                ></div>
              </div>

              <div className="relative w-full h-full">
                <Image
                  src="/bg-altar.png"
                  alt="Altar Gereja Katolik"
                  fill
                  className="object-contain z-20 drop-shadow-[0_15px_15px_rgba(0,0,0,0.4)]"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw"
                  priority={false}
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-yellow-50/10 mix-blend-overlay z-30"></div>
                <div className="absolute bottom-0 w-3/4 h-4 bg-black/20 rounded-full blur-lg mx-auto left-0 right-0 z-10"></div>
              </div>
            </div>

            <StatueImage
              src="/mary.png"
              alt="Patung Bunda Maria"
              position="right"
              isDesktop={isDesktop}
            />
          </div>

          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-t from-yellow-50/10 to-transparent mix-blend-overlay"></div>
          </div>
        </div>

        <div className="sm:hidden flex justify-center mb-8">
          <div
            ref={mobileCrossRef}
            className="flex items-center justify-center"
          >
            <div className="relative w-24 h-28">
              <Image
                src="/salib.webp"
                alt="Salib Kristus"
                fill
                className="object-contain drop-shadow-md"
                sizes="64px"
                priority={false}
              />
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div ref={titleRef} style={isDesktop ? { opacity: 0 } : {}}>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-[#261A00]">
              Selamat Datang di <br /> KMK St. Thomas Aquinas <br /> Institut
              Teknologi Sumatera
            </h2>
            <div className="h-1 w-16 sm:w-24 bg-[#FC696D] mx-auto mb-5 sm:mb-8"></div>
          </div>

          <div ref={descriptionRef} style={isDesktop ? { opacity: 0 } : {}}>
            <p className="text-sm sm:text-base lg:text-lg text-gray-700 mb-8 sm:mb-12 leading-relaxed px-4 sm:px-0">
              Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas Institut
              Teknologi Sumatera adalah komunitas iman yang mengajak semua
              mahasiswa Katolik untuk bertumbuh dalam kasih Kristus. Di sini,
              kita berbagi perjalanan iman, membangun persaudaraan sejati, dan
              melayani sesama dengan cinta kasih yang tulus.
            </p>
          </div>

          <div
            ref={cardsContainerRef}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12 px-4 sm:px-0"
          >
            {valueCards.map((card, index) => (
              <div
                key={index}
                className={
                  index === 2
                    ? "sm:col-span-2 md:col-span-1 mx-auto sm:max-w-xs md:max-w-none"
                    : ""
                }
                style={isDesktop ? { opacity: 0 } : {}}
              >
                <ValueCard
                  icon={card.icon}
                  title={card.title}
                  description={card.description}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-yellow-100/70 to-transparent"></div>
    </section>
  );
}
