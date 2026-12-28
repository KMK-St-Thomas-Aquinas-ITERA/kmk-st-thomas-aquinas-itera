"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import PWAManager from "@/components/common/PWAManager";

const Navbar = () => {
  const [navbar, setNavbar] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [triggerPWAInstall, setTriggerPWAInstall] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const offset = window.scrollY;
          setScrolled(offset > 50);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleItemClick = () => {
    setNavbar(false);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setTriggerPWAInstall(true);
  };

  const handlePWAInstallComplete = () => {
    setTriggerPWAInstall(false);
  };

  if (pathname.includes("/admin") || pathname.includes("/login")) return null;

  return (
    <nav
      className={`fixed top-0 z-40 w-full transition-all duration-500 ease-in-out ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-1 border-b border-gray-100"
          : "bg-gradient-to-r from-[#FCEDC6] to-[#FCEDC6]/90 py-2 sm:py-3"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={handleLogoClick}
              className={`relative transition-all duration-300 cursor-pointer ${
                scrolled ? "scale-95" : ""
              } overflow-hidden rounded-full hover:opacity-80 transition-opacity duration-200`}
              title="Pasang Aplikasi PWA"
            >
              <Image
                className="w-10 sm:w-12 md:w-14 object-contain"
                src="/logokmk.png"
                width={80}
                height={80}
                alt="Logo KMK"
                priority
              />
            </button>

            <div className="h-10 sm:h-12 w-0.5 bg-gradient-to-b from-[#FC696D]/80 via-[#FC696D] to-[#FC696D]/60 rounded-full"></div>

            <Link href="/" className="block text-left hover:opacity-85 transition-opacity">
              <p className="font-playfair text-xs sm:text-sm md:text-base lg:text-lg font-bold text-[#261A00] line-height-tight">
                KMK St. Thomas Aquinas
              </p>
              <div className="h-0.5 w-16 sm:w-20 md:w-24 bg-[#FC696D] rounded-full my-0.5"></div>
              <p className="font-rubik text-[10px] sm:text-xs md:text-sm lg:text-base font-medium text-[#261A00]/90">
                Institut Teknologi Sumatera
              </p>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {[
              { title: "Beranda", path: "/" },
              { title: "Profil", path: "/profil" },
              { title: "Event", path: "/event" },
              { title: "Lagu Misa", path: "/lagu-misa" },
              { title: "Jadwal Misa", path: "/jadwal-misa" },
              { title: "Doa Katolik", path: "/kumpulan-doa" },
            ].map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`relative px-3 py-2 rounded-lg font-playfair font-medium text-sm lg:text-base transition-all duration-300 overflow-hidden group ${
                  pathname === item.path
                    ? "text-white bg-[#FC696D] shadow-sm shadow-[#FC696D]/20"
                    : "text-[#261A00] hover:bg-[#FFDF9E]/60"
                }`}
              >
                <span className="relative z-10 font-playfair font-semibold">
                  {item.title}
                </span>
                {pathname === item.path ? (
                  <span className="absolute inset-0 bg-gradient-to-br from-[#FC696D] to-[#FC696D]/90 -z-0">
                    <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-white/20"></span>
                    <span className="absolute bottom-0 left-0 w-2 h-2 rounded-full bg-white/20"></span>
                  </span>
                ) : (
                  <span className="absolute inset-0 bg-[#FFDF9E]/0 group-hover:bg-[#FFDF9E]/60 transition-colors duration-300 -z-0"></span>
                )}
              </Link>
            ))}
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="md:hidden flex items-center">
            <button
              className={`p-1.5 rounded-lg transition-colors duration-300 ${
                navbar
                  ? "bg-red-50 text-[#FC696D] ring-2 ring-[#FC696D]/20"
                  : "text-[#261A00] hover:bg-[#FFDF9E]/50"
              } focus:outline-none`}
              onClick={() => setNavbar(!navbar)}
              aria-label={navbar ? "Close menu" : "Open menu"}
            >
              {navbar ? (
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <PWAManager
        triggerInstall={triggerPWAInstall}
        onInstallComplete={handlePWAInstallComplete}
      />

      {/* MOBILE MENU */}
      <div
        className={`md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-100 shadow-lg rounded-b-2xl absolute w-full left-0 transform transition-all duration-300 ease-in-out ${
          navbar
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-10 pointer-events-none"
        }`}
      >
        <div className="px-4 pt-3 pb-4 space-y-1.5">
          {[
            { title: "Beranda", path: "/" },
            { title: "Profil", path: "/profil" },
            { title: "Event", path: "/event" },
            { title: "Lagu Misa", path: "/lagu-misa" },
            { title: "Jadwal Misa", path: "/jadwal-misa" },
            { title: "Doa Katolik", path: "/kumpulan-doa" },
          ].map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={handleItemClick}
              className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-playfair font-medium transition-all duration-300 ${
                pathname === item.path
                  ? "bg-[#FCEDC6]/80 text-[#FC696D] border-l-4 border-[#FC696D] shadow-sm"
                  : "text-[#261A00] hover:bg-gray-50 hover:pl-5"
              }`}
            >
              {item.title}
              {pathname === item.path && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </Link>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#FCEDC6]/60 to-[#FCEDC6]/40 p-4 rounded-b-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-0.5 bg-[#FC696D]/80 rounded-full"></div>
              <div className="text-xs text-gray-700">
                <p className="font-medium">KMK St. Thomas Aquinas</p>
                <p>Institut Teknologi Sumatera</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <a
                href="https://www.instagram.com/kmkitera"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 bg-white rounded-full shadow-sm hover:bg-[#FFDF9E] hover:shadow-md transition-all duration-300"
                aria-label="Instagram"
              >
                <svg
                  className="w-4 h-4 text-[#261A00]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@kmkitera6600"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 bg-white rounded-full shadow-sm hover:bg-[#FFDF9E] hover:shadow-md transition-all duration-300"
                aria-label="YouTube"
              >
                <svg
                  className="w-4 h-4 text-[#261A00]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
