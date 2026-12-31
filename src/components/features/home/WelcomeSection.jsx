import Image from "next/image";
import { HandHeart, Heart, Users } from "lucide-react";

const VALUE_PILLARS = [
  {
    number: "01",
    title: "Pelayanan",
    verse:
      "Sebab Anak Manusia juga datang bukan untuk dilayani, melainkan untuk melayani.",
    reference: "Markus 10:45",
    Icon: HandHeart,
  },
  {
    number: "02",
    title: "Iman",
    verse:
      "Segala perkara dapat kutanggung di dalam Dia yang memberi kekuatan kepadaku.",
    reference: "Filipi 4:13",
    Icon: Heart,
  },
  {
    number: "03",
    title: "Persaudaraan",
    verse:
      "Beginilah kamu ketahui, bahwa kamu adalah murid-murid-Ku, yaitu jikalau kamu saling mengasihi.",
    reference: "Yohanes 13:35",
    Icon: Users,
  },
];

const ValueCard = ({ number, title, verse, reference, Icon }) => (
  <article className="group relative flex flex-col justify-between bg-[#FFFEFB] rounded-2xl border border-[#261A00]/10 p-6 sm:p-7 text-left shadow-[0_2px_10px_rgba(38,26,0,0.04)] hover:border-[#AD7E2D]/45 hover:shadow-[0_10px_28px_rgba(38,26,0,0.08)] transition-[border-color,box-shadow] duration-200 h-full overflow-hidden">
    {/* Quiet editorial top hairline accent */}
    <span
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-[3px] bg-[#E8D5A3] group-hover:bg-[#8B2E2F] transition-colors duration-200"
    />

    {/* Header: icon + pillar number + serif title */}
    <header className="mb-5">
      <div className="flex items-center justify-between mb-5">
        <div className="w-11 h-11 rounded-xl bg-[#FDF4DC] border border-[#795900]/12 flex items-center justify-center text-[#795900] group-hover:bg-[#8B2E2F] group-hover:text-[#FFF8EB] transition-colors duration-200">
          <Icon className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
        </div>
        <span className="font-playfair text-sm font-medium tracking-wide text-[#795900]/60 tabular-nums">
          {number}
        </span>
      </div>

      <h3 className="font-playfair text-xl sm:text-2xl font-semibold text-[#261A00] leading-snug text-balance">
        {title}
      </h3>
    </header>

    {/* Scripture verse */}
    <blockquote className="relative flex-1 mb-6">
      <span
        aria-hidden="true"
        className="block font-playfair text-4xl leading-none text-[#AD7E2D]/30 select-none mb-1"
      >
        &ldquo;
      </span>
      <p className="text-sm sm:text-[0.95rem] leading-[1.7] text-[#3F3526] text-pretty">
        {verse}
      </p>
    </blockquote>

    {/* Citation aligned cleanly along the bottom baseline */}
    <footer className="pt-4 border-t border-[#261A00]/8 flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="w-4 h-px bg-[#8B2E2F]/60 flex-shrink-0"
      />
      <cite className="not-italic text-xs sm:text-sm font-medium text-[#795900] tracking-wide">
        {reference}
      </cite>
    </footer>
  </article>
);

export default function WelcomeSection() {
  return (
    <section
      id="welcome-section"
      className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-[#FFF8EB] to-[#FCEDC6]/50 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        {/* KMK Logo Section */}
        <div className="flex justify-center mb-8 sm:mb-14">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48">
            <Image
              src="/hd-logo-kmk-500.png"
              alt="Logo KMK St. Thomas Aquinas"
              fill
              className="object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.22)]"
              sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, 192px"
              priority={true}
            />
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-[#261A00] text-balance">
              Selamat Datang di <br /> KMK St. Thomas Aquinas <br /> Institut
              Teknologi Sumatera
            </h2>
            <div className="h-1 w-16 sm:w-24 bg-[#FC696D] mx-auto mb-5 sm:mb-8"></div>
          </div>

          <div>
            <p className="text-sm sm:text-base lg:text-lg text-gray-700 mb-10 sm:mb-14 leading-relaxed px-4 sm:px-0 text-pretty">
              Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas Institut
              Teknologi Sumatera adalah komunitas iman yang mengajak semua
              mahasiswa Katolik untuk bertumbuh dalam kasih Kristus. Di sini,
              kita berbagi perjalanan iman, membangun persaudaraan sejati, dan
              melayani sesama dengan cinta kasih yang tulus.
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 px-2 sm:px-0">
          {VALUE_PILLARS.map((pillar) => (
            <ValueCard key={pillar.number} {...pillar} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
