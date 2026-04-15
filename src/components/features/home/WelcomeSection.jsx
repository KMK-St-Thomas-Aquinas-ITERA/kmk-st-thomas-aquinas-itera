import Image from "next/image";
import { useMemo } from "react";

const ValueCard = ({ icon, title, description }) => (
  <div className="flex flex-col items-center p-6 sm:p-8 
    bg-gradient-to-br from-[#FFFDF5]/90 via-[#FFF8EB]/60 to-[#FCEDC6]/40
    backdrop-blur-md 
    rounded-2xl border border-[#FCEDC6]/80
    shadow-[0_8px_32px_rgba(121,89,0,0.12)]
    hover:shadow-[0_16px_48px_rgba(121,89,0,0.2)]
    hover:-translate-y-2 transition-all duration-300 h-full
    relative overflow-hidden">

    {/* Efek kilap glassmorphism */}
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FCEDC6]/90 to-transparent"></div>
    <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#FFF8EB]/40 to-transparent rounded-t-2xl"></div>
    <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-[#FCEDC6]/30 to-transparent rounded-br-2xl"></div>

    {/* Icon */}
    <div className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 
      bg-gradient-to-br from-[#FCEDC6] to-[#F5D88A]
      rounded-2xl flex items-center justify-center mb-4
      shadow-[0_4px_12px_rgba(121,89,0,0.2)]
      border border-[#FCEDC6]/60">
      {icon}
    </div>

    {/* Title */}
    <h3 className="relative z-10 text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 text-[#261A00]">
      {title}
    </h3>

    {/* Description */}
    <p className="relative z-10 text-center text-xs sm:text-sm md:text-base text-[#795900]/80 flex-1 flex items-center italic">
      {description}
    </p>
  </div>
);

export default function WelcomeSection() {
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
              d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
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
      className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-[#FFF8EB] to-[#FCEDC6]/50 relative overflow-hidden"
    > 
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        {/* KMK Logo Section */}
        <div className="flex justify-center mb-8 sm:mb-16">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48">
            <div className="absolute inset-0 bg-gradient-radial from-yellow-100/30 via-transparent to-transparent rounded-full z-0"></div>
            <Image
              src="/hd-logo-kmk-500.png"
              alt="Logo KMK St. Thomas Aquinas"
              fill
              className="object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.3)]"
              sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, 192px"
              priority={true}
            />
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-[#261A00]">
              Selamat Datang di <br /> KMK St. Thomas Aquinas <br /> Institut
              Teknologi Sumatera
            </h2>
            <div className="h-1 w-16 sm:w-24 bg-[#FC696D] mx-auto mb-5 sm:mb-8"></div>
          </div>

          <div>
            <p className="text-sm sm:text-base lg:text-lg text-gray-700 mb-8 sm:mb-12 leading-relaxed px-4 sm:px-0">
              Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas Institut
              Teknologi Sumatera adalah komunitas iman yang mengajak semua
              mahasiswa Katolik untuk bertumbuh dalam kasih Kristus. Di sini,
              kita berbagi perjalanan iman, membangun persaudaraan sejati, dan
              melayani sesama dengan cinta kasih yang tulus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12 px-4 sm:px-0">
            {valueCards.map((card, index) => (
              <div
                key={index}
                className={
                  index === 2
                    ? "sm:col-span-2 md:col-span-1 mx-auto sm:max-w-xs md:max-w-none"
                    : ""
                }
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

      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
