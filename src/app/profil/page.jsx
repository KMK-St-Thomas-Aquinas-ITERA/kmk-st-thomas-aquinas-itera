"use client";

import React, { useEffect, useRef, useState, lazy, Suspense } from "react";
import Head from "next/head";
import HistorySection from "../../components/profil/HistorySection";
import VisionMissionSection from "../../components/profil/VisionMissionSection";
const OrganizationsSection = lazy(() =>
  import("../../components/profil/organization/OrganizationsSection")
);
import {
  initialAnimations,
  setupScrollAnimations,
  enhanceHoverEffects,
} from "../../utils/animations";
import ProfileStyles from "../../utils/profileStyles";

export default function ProfilePage() {
  const historyRef = useRef(null);
  const visionRef = useRef(null);
  const [isOrganizationVisible, setIsOrganizationVisible] = useState(false);

  useEffect(() => {
    initialAnimations();

    // Setup scroll animations
    const scrollObserver = setupScrollAnimations();

    // Enhance hover effects
    setTimeout(() => {
      enhanceHoverEffects();
    }, 1000);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsOrganizationVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    const organizationSection = document.querySelector(".organization-section");
    if (organizationSection) {
      observer.observe(organizationSection);
    }

    return () => {
      observer.disconnect();
      scrollObserver.disconnect();
    };
  }, []);

  return (
    <>
      <Head>
        <title>Profil | KMK St. Thomas Aquinas ITERA</title>
        <meta
          name="description"
          content="Profil KMK St. Thomas Aquinas ITERA"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <div className="min-h-screen bg-yellow-50">
        {/* Hero Section */}
        <div className="relative h-48 sm:h-64 md:h-80 lg:h-96 overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat filter opacity-60"
            style={{
              backgroundImage: "url('/bg-profil.png')",
            }}
          ></div>

          {/* Color Overlay - using the requested color scheme with reduced opacity */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#8B2E2F]/70 via-[#AD7E2D]/60 to-[#8B2E2F]/75"></div>

          {/* Decorative Pattern Overlay - hidden on mobile for cleaner look */}
          <div className="absolute inset-0 opacity-20 hidden sm:block">
            <div className="absolute top-10 right-10 w-32 h-32 border-2 border-white/30 rounded-full"></div>
            <div className="absolute bottom-20 left-10 w-24 h-24 border-2 border-white/20 rounded-full"></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white/25 rounded-lg rotate-45"></div>
            <div className="absolute bottom-1/3 right-1/4 w-20 h-20 border border-white/15 rounded-lg rotate-12"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 h-full flex items-center justify-center px-4">
            <div className="container mx-auto text-center">
              <div className="max-w-4xl mx-auto">
                {/* Main Title */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight drop-shadow-lg">
                  Profil
                  <span className="block text-white mt-1">
                    KMK St. Thomas Aquinas
                  </span>
                </h1>

                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/95 mb-4 sm:mb-6 max-w-3xl mx-auto leading-relaxed drop-shadow-md px-4">
                  Unit Kegiatan Mahasiswa Katolik
                  <span className="block">Institut Teknologi Sumatera</span>
                </p>

                {/* Decorative Line */}
                <div className="flex justify-center">
                  <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-transparent via-white to-transparent rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
          {/* History Section */}
          <div className="mb-12 sm:mb-16 md:mb-20">
            <HistorySection ref={historyRef} />
          </div>

          {/* Vision & Mission Combined Section */}
          <div className="mb-12 sm:mb-16 md:mb-20">
            <VisionMissionSection ref={visionRef} />
          </div>

          {/* Organization Section */}
          <div className="organization-section">
            <h2
              className="section-title text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4 sm:mb-6 md:mb-10 text-center px-4"
              style={{ opacity: 1, transform: "translateY(0)" }}
            >
              Struktur Organisasi
            </h2>

            <div className="text-center mb-4 sm:mb-6 md:mb-10 max-w-3xl mx-auto px-4">
              <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
                Kepengurusan KMK St. Thomas Aquinas dijalankan oleh
                mahasiswa-mahasiswa dengan semangat pelayanan dan dedikasi
                tinggi. Berikut adalah struktur kepengurusan organisasi kami.
              </p>
            </div>

            <Suspense
              fallback={
                <div className="text-center py-8 sm:py-12 bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8 max-w-6xl mx-auto mb-8 sm:mb-12">
                  <div
                    className="inline-block h-6 w-6 sm:h-8 sm:w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                    role="status"
                  >
                    <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                      Loading...
                    </span>
                  </div>
                  <p className="mt-3 sm:mt-4 text-gray-600 text-sm sm:text-base">
                    Memuat struktur organisasi...
                  </p>
                </div>
              }
            >
              {isOrganizationVisible && <OrganizationsSection />}
            </Suspense>
          </div>
        </div>
      </div>

      <style jsx global>
        {ProfileStyles}
      </style>
    </>
  );
}
