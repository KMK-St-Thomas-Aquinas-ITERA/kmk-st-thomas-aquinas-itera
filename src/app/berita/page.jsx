import BeritaCard from "@/components/beritaCard/BeritaCard";
import KalenderLiturgi from "@/components/kalenderLiturgi/KalenderLiturgi";
import KategoriCard from "@/components/kategoriCard/KategoriCard";
import FilterCard from "@/components/FilterCard/FilterCard";


export default function Home() {
  return (
    <div className="bg-[#FFF8EB] px-8 md:px-0">
      <div className="max-w-screen-2xl md:px-12 mx-auto">
        <div className="py-4 mt-4">
          <h1 className="font-poppins font-bold text-black text-3xl md:text-5xl text-center py-4">Berita Terkini</h1>
          <FilterCard />
        </div>
        {/* <BeitaCardMobile/> */}
        <div className="grid grid-cols-1 md:grid-cols-[3fr,1fr] gap-7">
          {/* LIST BERITA TERKINI */}
          <div className="flex flex-col gap-7  mb-10">
            <BeritaCard/>
            <div className="flex justify-between items-center gap-4">
              <button className="w-full md:w-64 drop-shadow-lg outline outline-2 bg-[#FFDF9E] font-poppins font-bold rounded-xl py-3 text-xl md:text-3xl text-[#795900]">
                Sebelumnya
              </button>
              <button className="w-full md:w-64 drop-shadow-lg outline outline-2 bg-[#FFDF9E] font-poppins font-bold rounded-xl py-3 text-xl md:text-3xl text-[#795900]">
                Selanjutnya
              </button>
            </div>
          </div>
          {/* KALENDER LITURGI */}
          <div>
            {/* Kalender Liturgi Hari ini */}
            <KalenderLiturgi/>
            
            {/* Kategori
            <KategoriCard/> */}
            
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
