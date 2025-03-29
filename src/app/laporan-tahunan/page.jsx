import LaporanTahunanCard from "@/components/laporanTahunanCard/LaporanTahunanCard";

export default function Home() {
  return (
    
    <div>
      <div className="bg-[#FFF8EB] px-12 md:px-0">
        <div className="flex flex-col justify-center items-center gap-8 p-3">
          <h1 className="w-full text-center font-poppins font-bold text-black text-4xl md:text-5xl pt-8">LAPORAN TAHUNAN</h1>  
          <LaporanTahunanCard/>
          <LaporanTahunanCard/>
          <LaporanTahunanCard/>
        </div>
      </div>
    </div>
  );
}
