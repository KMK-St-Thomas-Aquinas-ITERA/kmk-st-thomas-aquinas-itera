import React from 'react';

function LaporanTahunanCard() {
  return (
    <div className="max-w-screen-xl bg-[#FFDF9E] rounded-3xl shadow-xl overflow-hidden">
      <div className="relative bg-cover bg-center h-64">
        <img
          src="/bg-sejarah.png"
          alt="Background Image"
          className="absolute inset-0 w-full h-full object-cover filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent flex justify-end items-end">
          <div className="p-5">
            <p className="text-xl lg:text-3xl font-bold text-white">KEPENGURUSAN 2023/2024</p>
          </div>
        </div>
      </div>
      <div className="p-5 md:flex md:justify-between">
        <div className="md:w-3/4 md:pr-5">
          <p className="text-base md:text-lg font-poppins">
            KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan.
          </p>
        </div>
        <div className="md:w-1/4 md:pl-5">
          <div className="flex flex-col items-center justify-center">
            <img src="/qr.png" alt="QR Code" className="cursor-pointer w-24 h-24 md:w-32 md:h-32" />
            <p className="text-sm md:text-base text-center mt-2 font-semibold">
              Scan atau <a href='#' className='text-blue-600 underline'>Klik disini</a> untuk melihat dokumentasi
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LaporanTahunanCard;
