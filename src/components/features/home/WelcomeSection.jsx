import Image from "next/image";
import { HandHeart, HeartHandshake } from "lucide-react";

const LatinCrossIcon = ({ className, strokeWidth = 1.1, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M12 3v18" />
    <path d="M6.5 8.5h11" />
  </svg>
);

const VALUE_PILLARS = [
  {
    title: "Pelayanan",
    verse:
      "Sebab Anak Manusia juga datang bukan untuk dilayani, melainkan untuk melayani.",
    reference: "Markus 10:45",
    Icon: HandHeart,
  },
  {
    title: "Iman",
    verse:
      "Segala perkara dapat kutanggung di dalam Dia yang memberi kekuatan kepadaku.",
    reference: "Filipi 4:13",
    Icon: LatinCrossIcon,
  },
  {
    title: "Persaudaraan",
    verse:
      "Beginilah kamu ketahui, bahwa kamu adalah murid-murid-Ku, yaitu jikalau kamu saling mengasihi.",
    reference: "Yohanes 13:35",
    Icon: HeartHandshake,
  },
];

const ValuePillar = ({ title, verse, reference, Icon }) => (
  <article className="relative overflow-hidden flex flex-col justify-between py-6 md:py-3 md:px-7 first:pt-2 first:md:pl-2 last:pb-2 last:md:pr-4 text-left">
    {/* Large angled translucent liturgical watermark icon */}
    <Icon
      aria-hidden="true"
      strokeWidth={1.1}
      className="pointer-events-none select-none absolute -right-1 bottom-0 md:right-2 md:-bottom-1 w-24 h-24 sm:w-28 sm:h-28 text-[#AD7E2D]/[0.13] -rotate-12"
    />

    <div className="relative z-10">
      <h3 className="font-playfair text-xl sm:text-[1.35rem] font-medium text-[#261A00] leading-snug mb-3">
        {title}
      </h3>
      <blockquote className="text-sm sm:text-[15px] leading-[1.7] text-[#4A3F32] text-pretty mb-4">
        &ldquo;{verse}&rdquo;
      </blockquote>
    </div>
    <cite className="relative z-10 not-italic text-xs sm:text-[13px] font-medium text-[#8B2E2F] tracking-wide">
      {reference}
    </cite>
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

        <div className="max-w-4xl mx-auto border-t border-b border-[#261A00]/12 py-6 md:py-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#261A00]/12 px-2 sm:px-0">
          {VALUE_PILLARS.map((pillar) => (
            <ValuePillar key={pillar.title} {...pillar} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
