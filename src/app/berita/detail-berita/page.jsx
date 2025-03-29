import BeritaCard from "@/components/beritaCard/BeritaCard";
import KalenderLiturgi from "@/components/kalenderLiturgi/KalenderLiturgi";
import KategoriCard from "@/components/kategoriCard/KategoriCard";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#FFF8EB]">
      <div className="max-w-screen-2xl px-5 md:px-20 py-6 mx-auto">
        <div className="flex flex-col md:flex-row md:gap-24">
          <div className="flex flex-col md:w-3/4">
            <a href="/berita">
                    <button className="outline outline-5 w-full md:w-36 h-10 bg-[#FFDF9E] font-poppins font-bold rounded-xl text-l md:text-xl justify-center text-[#795900]">
                        Kembali
                    </button>
                </a>
                    <Image 
                        className="mt-6 w-auto h-96 aspect-square object-cover items-center rounded-xl bg-black"
                        src="/imageberita.png" 
                        height={1080} 
                        width={2160} 
                        alt="Gambar Berita"
                    />
            <div className="flex flex-col mt-4 font-poppins">
               <h1 className="font-bold text-2xl">Selamat Menempuh Ujian Tengah Semester</h1>
               <hr className="h-0.5 my-2 bg-gray-200 border-0 dark:bg-gray-700"></hr>
               <div className="flex flex-row">
                <p>Ditulis oleh Udin, Senin 15 Maret 2024</p>
                <button className="ml-2 flex h-max bg-[#795900] rounded-full font-poppins font-bold text-xs text-[#FFDF9E] items-center px-2 py-0.5">
                    #UTS
                </button>
               </div>
               <div className="text-justify mt-4 space-y-4">
               <p>
                KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu  andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang  kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan. KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu  andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang  kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan. KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu  andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang  kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan.
                </p>
                <p>
                KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu  andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang  kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan. KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu  andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang  kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan. KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu  andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang  kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan.
                </p>
                <p>
                KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu  andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang  kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan. KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu  andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang  kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan. KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu  andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang  kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan.
                </p>
               </div>
               <h1 className="mt-4 font-bold text-2xl">Dokumentasi</h1>

            </div>
            <div className="mt-8 gap-7 flex flex-col">
                <hr className="h-0.5 my-2 bg-gray-200 border-0 dark:bg-gray-700"></hr>
                <h1 className="font-bold text-3xl text-center"> Berita Lainnya</h1>
                <BeritaCard />
                <BeritaCard />
                <BeritaCard />
                <BeritaCard />
            </div>
          </div>
          {/* KALENDER LITURGI */}
          <div className=" md:w-1/4 mt-8 md:mt-0">
            {/* Kalender Liturgi Hari ini */}
            <KalenderLiturgi />
            {/* Kategori */}
            <KategoriCard />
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
