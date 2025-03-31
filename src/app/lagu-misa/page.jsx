// src/app/coming-soon/page.jsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";

export default function ComingSoonPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#8B2E2F] to-[#AD7E2D] text-white flex flex-col items-center justify-center font-poppins relative overflow-hidden">
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="smallGrid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
              />
            </pattern>
            <pattern
              id="grid"
              width="100"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <rect width="100" height="100" fill="url(#smallGrid)" />
              <path
                d="M 100 0 L 0 0 0 100"
                fill="none"
                stroke="white"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-[#A33E3E]/15 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-[#E6C656]/15 blur-3xl"></div>

      <div className="container mx-auto px-4 z-10 text-center">
        {/* Logo and Title */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto bg-white/10 rounded-full p-2 backdrop-blur-sm mb-4 flex items-center justify-center">
            <Image
              src="/logokmk.png"
              alt="Logo KMK St. Thomas Aquinas"
              width={150}
              height={150}
              className="rounded-full"
              priority
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">KMK St. Thomas Aquinas</h1>
          <p className="text-sm sm:text-base text-white/80 mt-1">Institut Teknologi Sumatera</p>
        </motion.div>

        {/* Coming Soon Text */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="my-10"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Coming Soon
          </h2>
          <div className="h-1 w-24 md:w-32 bg-[#E6C656] mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-white/80 max-w-lg mx-auto">
            Halaman ini sedang dalam pengembangan dan akan segera hadir.
          </p>
        </motion.div>

        {/* Back to Home Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#E2B732] text-[#7A1818] rounded-lg font-medium hover:bg-[#F0CA45] transition-all duration-300 hover:shadow-lg"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span>Kembali ke Beranda</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}