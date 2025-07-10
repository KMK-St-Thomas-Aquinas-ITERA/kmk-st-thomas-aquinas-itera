"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";
import {
  AtSign,
  MessageSquareQuote,
  Link as LinkIcon,
  Compass,
  Sparkles,
} from "lucide-react";

function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin") || pathname.startsWith("/login")) {
    return null;
  }

  return (
    <footer className="w-full bg-gradient-to-b from-[#FCEDC6] to-[#FCE6B4] border-t-2 border-yellow-200">
      <div className="container mx-auto max-w-screen-xl px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-4">
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-3 mb-2">
              <Image
                src="/logokmk.png"
                width={60}
                height={60}
                alt="Logo KMK"
                className="w-12 h-12"
              />
              <div>
                <p className="font-rubik font-bold text-[#261A00] text-lg leading-tight whitespace-nowrap">
                  KMK St. Thomas Aquinas
                </p>
                <div className="h-0.5 bg-[#FC696D] w-full rounded-full my-1" />
                <p className="font-rubik font-medium text-[#261A00]/90 text-sm">
                  Institut Teknologi Sumatera
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-gray-700 max-w-xs">
              Keluarga Mahasiswa Katolik yang bersemangat dalam iman,
              persaudaraan, dan pelayanan.
            </p>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#261A00] mb-4 flex items-center">
              <Compass size={20} className="mr-2 text-[#795900]" />
              Navigasi
            </h3>
            <div className="flex flex-col space-y-3">
              <Link
                href="/"
                className="text-sm text-gray-700 hover:text-[#FC696D] transition-colors"
              >
                Beranda
              </Link>
              <Link
                href="/profil"
                className="text-sm text-gray-700 hover:text-[#FC696D] transition-colors"
              >
                Profil KMK
              </Link>
              <Link
                href="/event"
                className="text-sm text-gray-700 hover:text-[#FC696D] transition-colors"
              >
                Event & Galeri
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#261A00] mb-4 flex items-center">
              <Sparkles size={20} className="mr-2 text-[#795900]" />
              Fitur & Sumber Daya
            </h3>
            <div className="flex flex-col space-y-3">
              <Link
                href="/lagu-misa"
                className="text-sm text-gray-700 hover:text-[#FC696D] transition-colors"
              >
                Lagu Misa
              </Link>
              <Link
                href="/jadwal-misa"
                className="text-sm text-gray-700 hover:text-[#FC696D] transition-colors"
              >
                Jadwal Misa
              </Link>
              <Link
                href="/kumpulan-doa"
                className="text-sm text-gray-700 hover:text-[#FC696D] transition-colors"
              >
                Kumpulan Doa
              </Link>
              <Link
                href="/#liturgical-calendar"
                scroll={true}
                className="text-sm text-gray-700 hover:text-[#FC696D] transition-colors"
              >
                Kalender Liturgi
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#261A00] mb-4 flex items-center">
              <LinkIcon size={20} className="mr-2 text-[#795900]" />
              Terhubung dengan Kami
            </h3>
            <div className="flex flex-col space-y-4">
              <div>
                <h4 className="font-semibold text-sm flex items-center text-gray-800">
                  <AtSign size={14} className="mr-2" />
                  Email
                </h4>
                <a
                  href="mailto:imtekkmkitera@gmail.com"
                  className="text-sm text-gray-700 hover:text-[#FC696D]"
                >
                  imtekkmkitera@gmail.com
                </a>
              </div>
              <div>
                <h4 className="font-semibold text-sm flex items-center text-gray-800">
                  <MessageSquareQuote size={14} className="mr-2" />
                  Media Sosial
                </h4>
                <div className="flex space-x-3 sm:space-x-4 mt-2">
                  <a
                    href="https://www.instagram.com/kmkitera"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                    aria-label="Instagram"
                  >
                    <div className="bg-[#fff8eb] p-2 rounded-full shadow-md transition-transform transform group-hover:scale-110 duration-300">
                      <Image
                        src="/instagram.png"
                        width={24}
                        height={24}
                        alt="Instagram"
                        className="w-6 h-6"
                      />
                    </div>
                  </a>
                  <a
                    href="https://www.youtube.com/@kmkitera6600"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                    aria-label="YouTube"
                  >
                    <div className="bg-[#fff8eb] p-2 rounded-full shadow-md transition-transform transform group-hover:scale-110 duration-300">
                      <Image
                        src="/youtube.png"
                        width={24}
                        height={24}
                        alt="YouTube"
                        className="w-6 h-6"
                      />
                    </div>
                  </a>
                  <a
                    href="https://open.spotify.com/intl-id/artist/1tUkmTNgsYiwQjtIXsLlCO"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                    aria-label="Spotify"
                  >
                    <div className="bg-[#fff8eb] p-2 rounded-full shadow-md transition-transform transform group-hover:scale-110 duration-300">
                      <Image
                        src="/spotify.png"
                        width={24}
                        height={24}
                        alt="Spotify"
                        className="w-6 h-6"
                      />
                    </div>
                  </a>
                  <a
                    href="https://www.tiktok.com/@kmk.itera"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                    aria-label="TikTok"
                  >
                    <div className="bg-[#fff8eb] p-2 rounded-full shadow-md transition-transform transform group-hover:scale-110 duration-300">
                      <div className="bg-black p-0.5 rounded-full">
                        <Image
                          src="/tiktok.png"
                          width={20}
                          height={20}
                          alt="TikTok"
                          className="w-5 h-5"
                        />
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#FC696D]/20 w-full h-px" />
      <div className="bg-transparent py-4">
        <div className="container mx-auto max-w-screen-xl px-4 sm:px-6 text-center">
          <p className="font-poppins text-xs sm:text-sm text-gray-700">
            © {new Date().getFullYear()} Divisi Implementasi Teknologi •
            Departemen Media Komunikasi Visual • KMK St. Thomas Aquinas ITERA
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
