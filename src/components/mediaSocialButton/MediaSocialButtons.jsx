import Image from "next/image";
import Link from "next/link";
import React from "react";

function MediaSocialButtons() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-5 px-4 sm:px-6 md:px-0">
      <Link
        href="https://open.spotify.com/intl-id/artist/1tUkmTNgsYiwQjtIXsLlCO"
        target="_blank"
        className="flex bg-[#45885D] gap-2 items-center justify-center rounded-2xl w-full py-3 cursor-pointer hover:bg-[#54a570] transition-all outline"
      >
        <Image
          className="w-8 md:w-8 lg:w-14"
          src="/spotify.png"
          width={50}
          height={50}
          alt="Spotify"
          priority // Menambahkan priority agar gambar memuat lebih cepat
        />
        <p className="font-poppins font-bold text-white text-sm md:text-3xl">
          Spotify
        </p>
      </Link>
      <Link
        href="https://www.tiktok.com/@kmk.itera"
        target="_blank"
        className="flex bg-[#000000] gap-2 items-center justify-center rounded-2xl w-full py-3 cursor-pointer hover:bg-[#242424] transition-all outline"
      >
        <Image
          className="w-8 md:w-8 lg:w-14"
          src="/tiktok.png"
          width={50}
          height={50}
          alt="Tiktok"
          priority // Menambahkan priority untuk kecepatan pemuatan
        />
        <p className="font-poppins font-bold text-white text-sm md:text-3xl">
          Tiktok
        </p>
      </Link>
      <Link
        href="https://www.instagram.com/kmkitera"
        target="_blank"
        className="flex bg-[#FFECEA] gap-2 items-center justify-center rounded-2xl w-full py-3 cursor-pointer hover:bg-[#fdd7d3] transition-all outline"
      >
        <Image
          className="w-8 md:w-8 lg:w-14"
          src="/instagram.png"
          width={50}
          height={50}
          alt="Instagram"
          priority // Menambahkan priority untuk kecepatan pemuatan
        />
        <p className="font-poppins font-bold text-[#FD6678] text-sm md:text-2xl lg:text-3xl">
          Instagram
        </p>
      </Link>
    </div>
  );
}

export default MediaSocialButtons;
