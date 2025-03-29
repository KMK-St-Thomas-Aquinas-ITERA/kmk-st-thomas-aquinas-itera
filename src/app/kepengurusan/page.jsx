import KalenderLiturgi from "@/components/kalenderLiturgi/KalenderLiturgi";
import KategoriCard from "@/components/kategoriCard/KategoriCard";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#FFF8EB] px-4 md:px-0">
      <div className="max-w-screen-2xl px-5 md:px-20 py-6 mx-auto">
        <div className="flex flex-col md:flex-row md:gap-24">
          <div className="flex flex-col md:w-3/4">
            <a href="/profil" className="md:hidden">
                <button className="outline outline-5 w-20 md:w-36 h-10 bg-[#FFDF9E] font-poppins font-bold rounded-xl text-l md:text-xl justify-center text-[#795900]">
                    Kembali
                </button>
            </a>
        <h1 className="mt-8 font-poppins font-bold text-xl md:text-2xl lg:text-3xl text-center">Kepengurusan 2019 / 2020</h1>
        <Image 
                    className="md:mt-5 w-auto h-full aspect-square object-cover items-center p-8 md:p-0"
                    src="/imageberita.png" 
                    height={1080} 
                    width={2160} 
                    alt="Gambar Berita"
                />
        </div>
          {/* KALENDER LITURGI */}
          <div className=" md:w-1/4 mt-8 md:mt-32">
            {/* Kalender Liturgi Hari ini */}
            <KalenderLiturgi />
            {/* KMK CHOIR PLAYBUTTON */}
            <div className="mt-5 h-40 overflow-hidden">
              <iframe src="https://open.spotify.com/embed/track/6eZBnAdGV6idwskKvNhSAF?utm_source=generator" width="100%" height="100%" allowFullScreen={false} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
