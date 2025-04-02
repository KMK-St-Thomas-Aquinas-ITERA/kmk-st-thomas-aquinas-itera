"use client";

import Image from "next/image";
import { useEffect, useRef, useMemo } from "react";
import anime from "animejs/lib/anime.es.js"; // Mengimpor versi ES module dari Anime.js V4

// Komponen terpisah untuk Card values
const ValueCard = ({ icon, title, description }) => {
  const cardRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: cardRef.current,
              translateY: [10, 0],
              opacity: [0, 1],
              easing: 'easeOutExpo',
              duration: 600
            });
            
            // Tambahkan event listener untuk hover
            const card = cardRef.current;
            const handleMouseEnter = () => {
              anime({
                targets: card,
                translateY: -8,
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                duration: 300,
                easing: 'easeOutCubic'
              });
            };
            
            const handleMouseLeave = () => {
              anime({
                targets: card,
                translateY: 0,
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                duration: 300,
                easing: 'easeOutCubic'
              });
            };
            
            card.addEventListener('mouseenter', handleMouseEnter);
            card.addEventListener('mouseleave', handleMouseLeave);
            
            // Clean up
            return () => {
              observer.disconnect();
              card.removeEventListener('mouseenter', handleMouseEnter);
              card.removeEventListener('mouseleave', handleMouseLeave);
            };
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    
    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);
  
  return (
    <div 
      ref={cardRef}
      className="flex flex-col items-center p-4 sm:p-6 bg-white rounded-xl shadow-sm border border-yellow-100"
      style={{ opacity: 0 }}
    >
      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#FCEDC6] rounded-full flex items-center justify-center mb-3 sm:mb-4">
        {icon}
      </div>
      <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 text-[#261A00]">
        {title}
      </h3>
      <p className="text-center text-xs sm:text-sm md:text-base text-gray-600">
        {description}
      </p>
    </div>
  );
};

// Komponen untuk gambar patung
const StatueImage = ({ src, alt, position }) => {
  const statueRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: statueRef.current,
              opacity: [0, 1],
              translateX: position === "left" ? [-50, 0] : position === "right" ? [50, 0] : [0, 0],
              easing: 'easeOutExpo',
              duration: 800,
              delay: position === "right" ? 100 : 0
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (statueRef.current) {
      observer.observe(statueRef.current);
    }
    
    return () => {
      if (statueRef.current) {
        observer.unobserve(statueRef.current);
      }
    };
  }, [position]);
  
  return (
    <div
      ref={statueRef}
      className="relative h-60 sm:h-72 md:h-80 flex items-end justify-center"
      style={{ opacity: 0 }}
    >
      <div className="relative w-40 md:w-48 h-56 md:h-64">
        <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-transparent to-yellow-50/30 z-20 mix-blend-overlay"></div>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)]"
          sizes="(max-width: 640px) 160px, 192px"
        />
        <div className="absolute bottom-0 w-24 h-3 bg-black/20 rounded-full blur-md mx-auto left-0 right-0 z-0"></div>
      </div>
      <div className="absolute -inset-4 bg-gradient-radial from-yellow-100/20 via-transparent to-transparent rounded-full z-0"></div>
    </div>
  );
};

const WelcomeSection = () => {
  // Refs untuk animasi
  const sectionRef = useRef(null);
  const altarRef = useRef(null);
  const crossRef = useRef(null);
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const glowPulseRef = useRef(null);
  const glowPulseDelayedRef = useRef(null);
  
  // Memoize data untuk cards
  const valueCards = useMemo(() => [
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
      title: "Iman & Spiritualitas",
      description:
        "\"Segala perkara dapat kutanggung di dalam Dia yang memberi kekuatan kepadaku\" (Filipi 4:13). Bertumbuh dalam iman melalui doa, Ekaristi, dan pendalaman Kitab Suci.",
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
      description:
        "\"Beginilah kamu ketahui, bahwa kamu adalah murid-murid-Ku, yaitu jikalau kamu saling mengasihi\" (Yohanes 13:35). Membangun relasi dan persaudaraan sejati dalam Kristus.",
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
            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "Pelayanan",
      description:
        "\"Sebab Anak Manusia juga datang bukan untuk dilayani, melainkan untuk melayani\" (Markus 10:45). Mengembangkan semangat pelayanan dan berbagi kasih.",
    },
  ], []);

  // Animasi background dan elemen saat komponen dimuat
  useEffect(() => {
    // Setup animasi pulse untuk elemen background
    anime({
      targets: glowPulseRef.current,
      opacity: [0.3, 0.6, 0.3],
      easing: 'easeInOutSine',
      duration: 8000,
      loop: true
    });
    
    anime({
      targets: glowPulseDelayedRef.current,
      opacity: [0.2, 0.5, 0.2],
      easing: 'easeInOutSine',
      duration: 7000,
      delay: 1500,
      loop: true
    });
    
    // Animasi untuk altar
    const altarObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: altarRef.current,
              opacity: [0, 1],
              translateY: [30, 0],
              easing: 'easeOutExpo',
              duration: 800,
              delay: 200
            });
            altarObserver.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (altarRef.current) {
      altarObserver.observe(altarRef.current);
    }
    
    // Animasi untuk salib mobile
    const crossObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: crossRef.current,
              opacity: [0, 1],
              scale: [0.8, 1],
              easing: 'easeOutExpo',
              duration: 600
            });
            crossObserver.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (crossRef.current) {
      crossObserver.observe(crossRef.current);
    }
    
    // Animasi untuk judul
    const titleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: titleRef.current,
              opacity: [0, 1],
              translateY: [20, 0],
              easing: 'easeOutExpo',
              duration: 600
            });
            
            // Animasi untuk divider setelah judul
            anime({
              targets: titleRef.current.querySelector('.divider'),
              width: [0, '6rem'],
              opacity: [0, 1],
              easing: 'easeOutExpo',
              duration: 600,
              delay: 300
            });
            
            titleObserver.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (titleRef.current) {
      titleObserver.observe(titleRef.current);
    }
    
    // Animasi untuk deskripsi
    const descriptionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: descriptionRef.current,
              opacity: [0, 1],
              translateY: [20, 0],
              easing: 'easeOutExpo',
              duration: 600,
              delay: 200
            });
            descriptionObserver.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (descriptionRef.current) {
      descriptionObserver.observe(descriptionRef.current);
    }
    
    return () => {
      if (altarRef.current) altarObserver.unobserve(altarRef.current);
      if (crossRef.current) crossObserver.unobserve(crossRef.current);
      if (titleRef.current) titleObserver.unobserve(titleRef.current);
      if (descriptionRef.current) descriptionObserver.unobserve(descriptionRef.current);
    };
  }, []);

  return (
    <section
      id="welcome-section"
      className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-yellow-50 to-yellow-100/70 relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background decorative elements */}
      <div className="absolute top-12 left-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-r from-yellow-200/30 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-12 right-0 w-32 sm:w-40 h-32 sm:h-40 bg-gradient-to-l from-yellow-200/30 to-transparent rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        {/* Desktop images row (hidden on mobile) */}
        <div className="relative w-full max-w-5xl mx-auto mb-8 sm:mb-16 hidden sm:block">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-center">
            {/* Left Statue - St. Joseph */}
            <StatueImage 
              src="/st-joseph.png" 
              alt="Patung Santo Yosef"
              position="left"
            />

            {/* Center Altar */}
            <div
              ref={altarRef}
              className="relative h-64 sm:h-80 md:h-96 z-20"
              style={{ opacity: 0 }}
            >
              <div className="absolute inset-0 z-10">
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-yellow-100/30 rounded-full blur-xl z-0"></div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-12 bg-yellow-50/30 blur-lg z-0"></div>

                <div
                  ref={glowPulseRef}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3/4 h-40 bg-gradient-to-b from-yellow-100/20 to-transparent skew-x-12 z-0"
                  style={{ opacity: 0.3 }}
                ></div>
                <div
                  ref={glowPulseDelayedRef}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3/4 h-40 bg-gradient-to-b from-yellow-100/20 to-transparent -skew-x-12 z-0"
                  style={{ opacity: 0.2 }}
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

            {/* Right Statue - Mary */}
            <StatueImage 
              src="/mary.png" 
              alt="Patung Bunda Maria"
              position="right" 
            />
          </div>
        </div>

        {/* Mobile cross - only visible on small screens */}
        <div className="sm:hidden flex justify-center mb-8">
          <div
            ref={crossRef}
            className="flex items-center justify-center"
            style={{ opacity: 0, transform: 'scale(0.8)' }}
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

        {/* Section content */}
        <div className="max-w-3xl mx-auto text-center">
          <div
            ref={titleRef}
            style={{ opacity: 0, transform: 'translateY(20px)' }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-[#261A00]">
              Selamat Datang di <br /> KMK St. Thomas Aquinas <br /> Institut
              Teknologi Sumatera
            </h2>
            <div className="h-1 w-16 sm:w-24 bg-[#FC696D] mx-auto mb-5 sm:mb-8 divider" style={{ width: 0 }}></div>
          </div>

          <div
            ref={descriptionRef}
            style={{ opacity: 0, transform: 'translateY(20px)' }}
          >
            <p className="text-sm sm:text-base lg:text-lg text-gray-700 mb-8 sm:mb-12 leading-relaxed px-4 sm:px-0">
              Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas Institut
              Teknologi Sumatera adalah komunitas iman yang mengajak semua
              mahasiswa Katolik untuk bertumbuh dalam kasih Kristus. Di sini,
              kita berbagi perjalanan iman, membangun persaudaraan sejati, dan
              melayani sesama dengan cinta kasih yang tulus.
            </p>
          </div>

          {/* Value cards */}
          <div
            ref={cardsContainerRef}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12 px-4 sm:px-0"
          >
            {valueCards.map((card, index) => (
              <div 
                key={index} 
                className={index === 2 ? "sm:col-span-2 md:col-span-1 mx-auto sm:max-w-xs md:max-w-none" : ""}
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
};

export default WelcomeSection;