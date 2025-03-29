import React from 'react';

function EventCard() {
  return (
    <div className="w-auto rounded-3xl overflow-hidden shadow-lg transition-all duration-300 hover:scale-105 flex flex-col drop-shadow-lg">
      {/* Container untuk gambar latar belakang */}
      <div
        className="bg-cover w-full md:w-96 bg-center h-32 md:h-52 lg:h-64 xl:h-72"
        style={{ backgroundImage: "url('/image23.png')" }}
      >
        {/* Gradient overlay untuk teks */}
        <div className="bg-gradient-to-t from-black to-transparent flex flex-col justify-end p-2 md:p-5 h-full">
          {/* Judul acara */}
          <div className="flex text-left font-bold font-poppins text-white text-sm md:text-lg lg:text-xl xl:text-2xl">
            <p>NATAL KMK 2024</p>
          </div>
          {/* Tombol-tombol kategori/acara */}
          <div className="hidden md:flex flex-wrap mt-1 space-x-2">
            <button className="bg-[#795900] rounded-full text-[12px] md:text-sm xl:text-base font-poppins font-bold text-[#FFDF9E] px-3 py-1">
              18 Maret 2024
            </button>
            <button className="bg-[#795900] rounded-full text-[12px] md:text-sm xl:text-base font-poppins font-bold text-[#FFDF9E] px-3 py-1">
              #UTS
            </button>
          </div>
        </div>
      </div>
      {/* Tombol-tombol kategori/acara untuk mobile */}
      <div className="flex flex-wrap sm:flex-col p-2 md:hidden bg-[#FFDF9E] gap-2">
        <button className="bg-[#795900] rounded-3xl text-[12px] md:text-sm xl:text-base w-max font-poppins font-bold text-[#FFDF9E] px-3 py-1">
          18 Maret 2024
        </button>
        <button className="bg-[#795900] rounded-3xl text-[12px] md:text-sm xl:text-base w-max font-poppins font-bold text-[#FFDF9E] px-3 py-1">
          #UTS
        </button>
      </div>
    </div>
  );
}

export default EventCard;
