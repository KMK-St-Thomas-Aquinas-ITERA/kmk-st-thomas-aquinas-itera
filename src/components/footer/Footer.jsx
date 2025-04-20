// src\components\footer\Footer.jsx
"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";

function Footer() {
  const pathname = usePathname();
  if (pathname.includes("/admin") || pathname.includes("/login")) return null;

  return (
    <footer className="w-full bg-gradient-to-b from-[#FCEDC6] to-[#FCE6B4] mt-6 sm:mt-10">
      <div className="container mx-auto max-w-screen-xl px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3 md:gap-12">
          {/* LOGO & NAME */}
          <div className="flex flex-col space-y-3 sm:space-y-4">
            <div className="flex items-center space-x-2 sm:space-x-3 mb-1 sm:mb-2">
              <Image
                src="/logokmk.png"
                width={60}
                height={60}
                alt="Logo KMK"
                className="w-10 h-10 sm:w-12 sm:h-12"
                priority
              />
              <div>
                <p className="font-rubik font-bold text-[#261A00] text-base sm:text-lg md:text-xl leading-tight">
                  KMK St. Thomas Aquinas
                </p>
                <div className="h-0.5 bg-[#FC696D] w-full rounded-full my-0.5 sm:my-1" />
                <p className="font-rubik font-medium text-[#261A00] text-xs sm:text-sm md:text-base">
                  Institut Teknologi Sumatera
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-gray-700 mt-1 sm:mt-2 max-w-xs">
              Komunitas mahasiswa Katolik yang bersemangat dalam iman,
              persaudaraan, dan pelayanan.
            </p>
          </div>

          {/* HUBUNGI KAMI & SARAN */}
          <div className="flex flex-col space-y-4 sm:space-y-6">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#261A00] mb-2 sm:mb-3 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Hubungi Kami
              </h3>
              <p className="text-sm text-gray-700 hover:text-[#FC696D] transition-colors duration-300 flex items-center cursor-pointer">
                <span className="inline-block">imtekkmkitera@gmail.com</span>
              </p>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#261A00] mb-2 sm:mb-3 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                  />
                </svg>
                Kritik dan Saran
              </h3>
              <Link
                href="/"
                className="inline-block text-sm text-gray-700 hover:text-[#D85457] transition-colors duration-300 font-medium"
              >
                Kirim disini ajaa!!
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3 w-3 sm:h-4 sm:w-4 inline-block ml-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* SOCIAL MEDIA */}
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#261A00] mb-3 sm:mb-4 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Social Media
            </h3>
            <div className="flex space-x-3 sm:space-x-4">
              <a
                href="https://www.instagram.com/kmkitera"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
                aria-label="Instagram"
              >
                <div className="bg-[#fff8eb] p-1.5 sm:p-2 rounded-full shadow-md transition-transform transform group-hover:scale-110 duration-300">
                  <Image
                    src="/instagram.png"
                    width={24}
                    height={24}
                    alt="Instagram"
                    className="w-5 h-5 sm:w-6 sm:h-6"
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
                <div className="bg-[#fff8eb] p-1.5 sm:p-2 rounded-full shadow-md transition-transform transform group-hover:scale-110 duration-300">
                  <Image
                    src="/spotify.png"
                    width={24}
                    height={24}
                    alt="Spotify"
                    className="w-5 h-5 sm:w-6 sm:h-6"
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
                <div className="bg-[#fff8eb] p-1.5 sm:p-2 rounded-full shadow-md transition-transform transform group-hover:scale-110 duration-300">
                  <div className="bg-black p-0.5 sm:p-1 rounded-full">
                    <Image
                      src="/tiktok.png"
                      width={18}
                      height={18}
                      alt="TikTok"
                      className="w-4 h-4 sm:w-4.5 sm:h-4.5"
                    />
                  </div>
                </div>
              </a>
              <a
                href="https://www.youtube.com/@kmkitera6600"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
                aria-label="YouTube"
              >
                <div className="bg-[#fff8eb] p-1.5 sm:p-2 rounded-full shadow-md transition-transform transform group-hover:scale-110 duration-300">
                  <Image
                    src="/youtube.png"
                    width={24}
                    height={24}
                    alt="YouTube"
                    className="w-5 h-5 sm:w-6 sm:h-6"
                  />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="bg-[#FC696D] w-full h-0.5" />
      <div className="bg-[#FCEDC6] py-3 sm:py-4">
        <div className="container mx-auto max-w-screen-xl px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center">
          <p className="font-poppins text-xs sm:text-sm text-gray-700 text-center md:text-left">
            &copy; {new Date().getFullYear()} KMK St. Thomas Aquinas ITERA
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;